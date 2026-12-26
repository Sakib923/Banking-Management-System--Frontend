export default function BrandMark() {
  return (
    <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-600 text-white shadow-[0_8px_24px_rgba(124,58,237,0.35)]">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path d="M4 7.5L12 3l8 4.5v9L12 21l-8-4.5v-9z" stroke="currentColor" strokeWidth="1.7" />
        <path d="M4 7.5l8 4.5 8-4.5M12 12v9" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    </span>
  );
}