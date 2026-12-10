export default function handler(req: any, res: any) {
  res.status(200).json({
    latestVersion: '1.1.0',
    minimumVersion: '1.0.0',
    downloadUrl: 'https://xencard.com/download',
    releaseNotes: [
      'Official rebrand to Xencard with Xentro Red & Gold theme',
      '6-character unique alphanumeric Xencard ID',
      'Improved on-device OCR layout and field placement',
      'Responsive keyboard navigation across auth and onboarding',
      'Offline-first contact management & Xeni AI assistant',
    ],
  });
}
