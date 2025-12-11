export default function FormField({ label, richText = false, ...props }) {
  return (
    <div className="form-field">
      <label>{label}</label>
      {richText ? <textarea {...props} /> : <input {...props} />}
    </div>
  );
}
