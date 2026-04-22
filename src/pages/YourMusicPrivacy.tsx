import { Link } from 'react-router-dom'
import './privacy.css'
import Cursor from '../portfolio/components/Cursor'

export default function YourMusicPrivacy() {
  return (
    <div className="pp-root">
      <Cursor />
      <nav className="pp-nav">
        <Link to="/">Home</Link>
        <span className="pp-nav-divider">/</span>
        <span className="pp-nav-current">Privacy Policy</span>
      </nav>

      <div className="pp-body">
        <div className="pp-badge">Legal</div>
        <h1 className="pp-title">Privacy Policy</h1>
       
        <div className="pp-section">
          <h2>Overview</h2>
          <p>The YourMusic team is committed to protecting your privacy. This Privacy Policy explains how the YourMusic app handles your information. We keep things simple: <strong>YourMusic does not collect, store, or share any personal information.</strong></p>
        </div>

        <div className="pp-section">
          <h2>Information We Collect</h2>
          <p>YourMusic uses <strong>Firebase Analytics</strong> and <strong>Firebase Crashlytics</strong> (provided by Google) to improve app stability and understand general usage patterns. These services may collect:</p>
          <ul>
            <li>Anonymous usage events and app interactions</li>
            <li>Crash logs and diagnostic data</li>
          </ul>
          <p>This data is <strong>anonymized</strong>, never linked to your personal identity, and is used solely to improve the app experience. No data is sold or shared with third parties for advertising purposes.</p>
          <p>YourMusic does <strong>not</strong> collect:</p>
          <ul>
            <li>Personal identification information (name, email, phone number, etc.)</li>
            <li>Location data</li>
            <li>Any data transmitted to external servers beyond the Firebase services mentioned above</li>
          </ul>
        </div>

        <div className="pp-section">
          <h2>Advertisements</h2>
          <p>YourMusic is <strong>completely ad-free</strong>. No advertisements are displayed within the app, and no third-party ad networks are integrated.</p>
        </div>

        <div className="pp-section">
          <h2>Permissions</h2>
          <p>YourMusic requests only the permissions necessary for core functionality:</p>
          <ul>
            <li><strong>Storage Permission</strong> — Required to scan your device for audio files, display song metadata, rename song files, and remove songs from your device.</li>
          </ul>
          <p>No permission data is transmitted outside your device. All operations are performed locally.</p>
        </div>

        <div className="pp-section">
          <h2>Offline Functionality</h2>
          <p>YourMusic is designed to work entirely offline. You can access and enjoy your music library anytime, anywhere, without an internet connection.</p>
        </div>

        <div className="pp-section">
          <h2>Children's Privacy</h2>
          <p>YourMusic complies with the <strong>Children's Online Privacy Protection Act (COPPA)</strong>. We do not knowingly collect personal information from children under the age of 13. If you are a parent or guardian and believe your child has provided personal information through the app, please contact us immediately and we will take steps to remove such information.</p>
        </div>

        <div className="pp-section">
          <h2>Changes to This Policy</h2>
          <p>YourMusic reserves the right to update this Privacy Policy at any time. When significant changes are made, a notice may be posted on our website alongside the updated policy. Your continued use of the app following any changes constitutes your acceptance of the revised Privacy Policy. We encourage you to review this policy periodically.</p>
        </div>

        <div className="pp-contact">
          <p>If you have any questions or concerns regarding this Privacy Policy, please reach out:</p>
          <p>📧 <a href="mailto:dolakrishnan.dev@gmail.com">dolakrishnan.dev@gmail.com</a></p>
        </div>

        <p className="pp-footer">YourMusic — Your music, your device, your privacy.</p>
      </div>
    </div>
  )
}
