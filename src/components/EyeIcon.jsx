export default function EyeIcon({ hidden }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
    >
      {hidden ? (
        <>
          <path d="M3 3l18 18" />
          <path d="M10.58 10.58a2 2 0 102.83 2.83" />
          <path d="M9.88 5.07A10.9 10.9 0 0112 4.75c5.5 0 9 6.25 9 7.25a9.3 9.3 0 01-2.16 3.19M6.61 6.61A10.8 10.8 0 003 12c0 1 3.5 7.25 9 7.25a9.7 9.7 0 003.18-.53" />
        </>
      ) : (
        <>
          <path d="M3 12s3.5-7.25 9-7.25S21 12 21 12s-3.5 7.25-9 7.25S3 12 3 12z" />
          <circle cx="12" cy="12" r="2.75" />
        </>
      )}
    </svg>
  );
}
