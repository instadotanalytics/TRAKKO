import { LoaderCircle } from "lucide-react";

const LoadingSpinner = ({
  size = 32,
  text = "Loading...",
  fullScreen = false,
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 ${
        fullScreen ? "min-h-screen bg-[#F7FAFC]" : "py-12"
      }`}
    >
      <LoaderCircle
        size={size}
        className="animate-spin text-[#0CA6B7]"
      />

      {text && (
        <p className="text-sm font-medium text-[#536B89]">
          {text}
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;