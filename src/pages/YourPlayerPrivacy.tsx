import { Link } from 'react-router-dom'
import './privacy.css'
import Cursor from '../portfolio/components/Cursor'

export default function YourPlayerPrivacy() {
  return (
    <div className="pp-root">
      <Cursor />
      <nav className="pp-nav">
        <Link to="/">Home</Link>
        <span className="pp-nav-divider">/</span>
        <Link to="/yourplayer">YourPlayer</Link>
        <span className="pp-nav-divider">/</span>
        <span className="pp-nav-current">Privacy Policy</span>
      </nav>

      <div className="pp-body">
        <div className="pp-badge">Legal</div>
        <h1 className="pp-title">Privacy Policy</h1>
        
        <div className="pp-section">
          <h2>Overview</h2>
          <p>The YourPlayer team is committed to protecting your privacy. This Privacy Policy explains how the YourPlayer app handles your information. We keep things simple: <strong>YourPlayer does not collect, store, or share any personal information.</strong></p>
        </div>

        <div className="pp-section">
          <h2>Information We Collect</h2>
          <p>YourPlayer uses <strong>Firebase Analytics</strong> and <strong>Firebase Crashlytics</strong> (provided by Google) to improve app stability and understand general usage patterns. These services may collect:</p>
          <ul>
            <li>Anonymous usage events and app interactions</li>
            <li>Crash logs and diagnostic data</li>
          </ul>
          <p>This data is <strong>anonymized</strong>, never linked to your personal identity, and is used solely to improve the app experience. No data is sold or shared with third parties for advertising purposes.</p>
          <p>YourPlayer does <strong>not</strong> collect:</p>
          <ul>
            <li>Personal identification information (name, email, phone number, etc.)</li>
            <li>Location data</li>
            <li>Any data transmitted to external servers beyond the Firebase and update services mentioned above</li>
          </ul>
        </div>

        <div className="pp-section">
          <h2>Advertisements</h2>
          <p>YourPlayer is <strong>completely ad-free</strong>. No advertisements are displayed within the app, and no third-party ad networks are integrated.</p>
        </div>

        <div className="pp-section">
          <h2>Permissions</h2>
          <p>YourPlayer requests only the permissions necessary for core functionality:</p>
          <ul>
            <li><strong>Storage Permission</strong> — Required to scan your device for video files, display media metadata, and enable local playback.</li>
            <li><strong>Internet Permission</strong> — Used exclusively for in-app update checks (via Play Store) and in-app review prompts. No personal data is transmitted.</li>
            <li><strong>Notification Permission</strong> — Used to display local notifications related to syncing your media library with the local database on your device. No notifications are sent from external servers.</li>
          </ul>
        </div>

        <div className="pp-section">
          <h2>Offline Functionality</h2>
          <p>YourPlayer is designed to work entirely offline. You can browse and play your local video library anytime, anywhere, without an internet connection.</p>
        </div>

        <div className="pp-section">
          <h2>Children's Privacy</h2>
          <p>YourPlayer complies with the <strong>Children's Online Privacy Protection Act (COPPA)</strong>. We do not knowingly collect personal information from children under the age of 13. If you are a parent or guardian and believe your child has provided personal information through the app, please contact us immediately and we will take steps to remove such information.</p>
        </div>

        <div className="pp-section">
          <h2>Changes to This Policy</h2>
          <p>YourPlayer reserves the right to update this Privacy Policy at any time. When significant changes are made, a notice may be posted on our website alongside the updated policy. Your continued use of the app following any changes constitutes your acceptance of the revised Privacy Policy. We encourage you to review this policy periodically.</p>
        </div>

        <div className="pp-contact">
          <p>If you have any questions or concerns regarding this Privacy Policy, please reach out:</p>
          <p>📧 <a href="mailto:dolakrishnan.dev@gmail.com">dolakrishnan.dev@gmail.com</a></p>
        </div>

        <p className="pp-footer">YourPlayer — Your videos, your device, your privacy.</p>
      </div>
    </div>
  )
}
