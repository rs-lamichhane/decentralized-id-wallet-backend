// src/did-issuer.ts
import * as crypto from 'crypto';

interface VerifiableCredential {
    "@context": string[];
    "id": string;
    "type": string[];
    "issuer": string;
    "issuanceDate": string;
    "credentialSubject": {
        "id": string;
        [key: string]: any;
    };
    "proof": {
        "type": string;
        "created": string;
        "verificationMethod": string;
        "proofPurpose": string;
        "jws": string;
    };
}

export class DecentralizedIssuer {
    private keyPair: crypto.KeyPairSyncResult<string, string>;
    private issuerDid: string;

    constructor(issuerDomain: string) {
        // Generate a mock Ed25519 keypair for signing
        this.keyPair = crypto.generateKeyPairSync('ed25519', {
            publicKeyEncoding: { type: 'spki', format: 'pem' },
            privateKeyEncoding: { type: 'pkcs8', format: 'pem' }
        });
        
        // Mocking a Decentralized Identifier (DID)
        const pubKeyHash = crypto.createHash('sha256').update(this.keyPair.publicKey).digest('hex').substring(0, 16);
        this.issuerDid = `did:web:${issuerDomain}:${pubKeyHash}`;
    }

    public issueCredential(subjectDid: string, claims: object): VerifiableCredential {
        const payload = {
            id: `urn:uuid:${crypto.randomUUID()}`,
            issuer: this.issuerDid,
            issuanceDate: new Date().toISOString(),
            credentialSubject: {
                id: subjectDid,
                ...claims
            }
        };

        // Sign the payload (Mock JWS)
        const sign = crypto.createSign('SHA256');
        sign.update(JSON.stringify(payload));
        const signature = sign.sign(this.keyPair.privateKey, 'base64');

        return {
            "@context": ["https://www.w3.org/2018/credentials/v1"],
            "id": payload.id,
            "type": ["VerifiableCredential", "UniversityDegreeCredential"],
            "issuer": this.issuerDid,
            "issuanceDate": payload.issuanceDate,
            "credentialSubject": payload.credentialSubject,
            "proof": {
                "type": "Ed25519Signature2018",
                "created": new Date().toISOString(),
                "verificationMethod": `${this.issuerDid}#keys-1`,
                "proofPurpose": "assertionMethod",
                "jws": signature
            }
        };
    }
}

// Demo execution
if (require.main === module) {
    const issuer = new DecentralizedIssuer("university.edu");
    const studentDid = "did:ethr:0x1234567890abcdef";
    
    console.log("Issuing W3C Verifiable Credential...");
    const vc = issuer.issueCredential(studentDid, {
        degree: "MSc Cyber Security",
        university: "Robert Gordon University"
    });
    
    console.log(JSON.stringify(vc, null, 2));
}
