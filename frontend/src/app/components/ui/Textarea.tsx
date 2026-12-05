interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export default function Textarea({ label, error, ...props }: TextareaProps) {
  return (
    <div>
      <label>{label}</label>
      <textarea rows={8} {...props} />
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}