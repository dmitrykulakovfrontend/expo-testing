import { Button } from "react-native";
import * as WebBrowser from 'expo-web-browser';

export default function SocialSignIn() {
  async function loginWithTikTok() {
  const authUrl = 'https://backend.atomeistee.workers.dev/auth/login';

  const result = await WebBrowser.openAuthSessionAsync(
    authUrl,
    'impromptertest://redirect-url' // deep link configured in app.json
  );
  console.log(result);

  // Some OAuth providers redirect back to deep-link, 
  // but in our backend design TikTok redirects ONLY to backend.
  // So after login, backend creates a session and your app fetches /me.
}
    return (
        <>
            <Button title="Login with TikTok" onPress={loginWithTikTok} />
        </>
    );
}