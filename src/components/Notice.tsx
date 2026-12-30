import { useEffect } from "react";
import { useNoticeStore } from "../stores/noticeStore";

const NOTICE_DURATION_MS = 5000;

export default function Notice() {
  const message = useNoticeStore((state) => state.message);
  const clearNotice = useNoticeStore((state) => state.clearNotice);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(clearNotice, NOTICE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [message, clearNotice]);

  return (
    <div className="notice-region" role="status">
      {message && <p className="notice">{message}</p>}
    </div>
  );
}
