
import { OAuth2Client } from 'google-auth-library';

const client = new OAuth2Client();
export async function verifyIdToken(token) {
  const ticket = await client.verifyIdToken({
      idToken: token,
      audience: "990055118988-a75lag4ndbr9khud92rf6uenh6i7t8a5.apps.googleusercontent.com",  
  });
  const payload = ticket.getPayload();
  const userid = payload['sub'];
  return payload; 
}
