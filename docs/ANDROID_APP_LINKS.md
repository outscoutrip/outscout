# Android app link certificate setup

The Expo Android application ID is `com.outscout.app`.

## Digital Asset Links

`web/public/.well-known/assetlinks.json` publishes the Android package, the
three supplied SHA-256 signing-certificate fingerprints, and the SHA-256
fingerprint for the current GitHub Actions upload key. Next/Vercel serves this
file at `https://<web-host>/.well-known/assetlinks.json`. It is public metadata,
not a secret, and does not belong in `.env`.

The file must be reachable over HTTPS on every exact web host that is later
listed in Android's verified `https` intent filter. The production web origin
currently used by the app is the `EXPO_PUBLIC_WEB_URL` GitHub Actions value. Once
this file is deployed, check that origin and any custom domain directly; each
host needs to return the JSON with HTTP 200 and without redirecting the
`/.well-known/assetlinks.json` path.

## Google Android OAuth

The SHA-1 fingerprints are for the Android OAuth client in Google Cloud Console.
Create or update the Android client with package `com.outscout.app` and register
the certificate SHA-1 fingerprints there. They are not runtime environment
variables, and storing them in `.env` would not configure Google OAuth.

```text
2C:C9:55:A4:F2:1F:55:C4:56:0F:DE:36:2A:95:BA:DD:E0:6A:87:DE
F3:C2:5F:FE:7A:A0:64:B4:34:79:22:AF:3F:FE:F9:01:A2:89:46:12
78:FE:44:E9:1E:0B:CE:C4:D7:47:D5:1C:8A:24:5F:15:CE:B6:F2:4D
```

The corresponding SHA-256 values used by `assetlinks.json` are:

```text
B2:96:5C:17:06:7F:E4:61:97:B6:38:E7:8A:B3:E7:CA:47:52:21:75:A4:A9:7C:CE:99:56:1B:0F:1E:B2:AE:6E
95:0C:20:8D:46:1D:21:10:6A:96:85:31:FD:E0:EC:87:CC:F4:AE:F0:7C:87:30:31:FB:32:D2:61:8F:01:11:FA
86:9D:8A:3D:CC:66:68:AD:F0:7F:7F:B7:38:A4:D0:75:28:10:22:73:89:41:8A:45:DC:05:A2:38:B6:85:8D:EF
```

The three pairs were supplied by the owner. The current release workflow upload
certificate was separately checked from its public PEM backup and matches the
documented SHA-1 `44:97:12:4E:F2:27:95:97:3B:6B:E6:C8:EC:CD:45:94:3A:71:25:B0`;
its SHA-256 is `BD:96:18:28:26:A0:5D:1C:E0:4C:BF:83:72:45:E5:AE:2E:64:61:C3:28:19:06:3C:4F:51:3A:EC:32:AF:94:74` and is also in `assetlinks.json`. Confirm which of the three owner-supplied pairs is the Play App Signing key or another supported signer in Google Play Console before removing any existing fingerprints. The association file allows all listed certificates to claim the same domain for this package.

## Deep-link implementation still required

This prepares the domain association only. Android `autoVerify` intent filters,
Expo Router URL mapping, route-level authorization, and installed-app link
verification are separate work. Add the exact production hosts to the app
configuration when implementing those routes; do not claim verified links until
the deployed file and a signed install have both been checked.
