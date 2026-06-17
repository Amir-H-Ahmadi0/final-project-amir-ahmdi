import { Star } from "lucide-react";
import { useState } from "react";

export default function Rating() {
  const [rating, setRating] = useState(0);

  return (
    <div className="flex items-center gap-1 mt-3">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => setRating(star)}
          className="cursor-pointer"
        >
          <Star
            className={`w-5 h-4 transition ${
              star <= rating
                ? "fill-yellow-400 text-yellow-400"
                : "text-gray-300"
            }`}
          />
        </button>
      ))}
    </div>
  );
}
