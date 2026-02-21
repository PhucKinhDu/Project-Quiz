import { useEffect, useState } from "react";

export default function QuestionTimer({ timeout, onTimeOut, mode }) {
  const [remainingTime, setRemainingTime] = useState(timeout);

  // Khi hết thời gian (user k chọn câu trả lời):
  useEffect(() => {
    // console.log("Timeout đc gọi!");
    const timer = setTimeout(onTimeOut, timeout);

    return () => {
      clearTimeout(timer);
    };
  }, [timeout, onTimeOut]);

  // Tính toán thời gian còn lại:
  useEffect(() => {
    // console.log("setInterval đc gọi!");
    const interval = setInterval(() => {
      setRemainingTime((prevRemainingTime) => prevRemainingTime - 100);
    }, 100);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return <progress max={timeout} value={remainingTime} className={mode} />;
}
