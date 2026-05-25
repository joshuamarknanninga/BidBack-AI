export default function FollowUpPreview({ sms, email, onCopySms, onCopyEmail, onSaveTemplate }) {
  return <section className="card"><h3>Follow-Up Message Preview</h3><div className="message-grid"><div><h4>SMS</h4><p>{sms}</p><button className="btn" onClick={onCopySms}>Copy SMS</button></div><div><h4>Email</h4><pre>{email}</pre><button className="btn" onClick={onCopyEmail}>Copy Email</button></div></div><button className="btn primary" onClick={onSaveTemplate}>Save as Template</button></section>;
}
