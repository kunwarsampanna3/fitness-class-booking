import type { Category } from "../types/FitnessClass";

interface ClassImageProps {
  category: Category;
  className: string;
}

const altText: Record<Category, string> = {
  Yoga: "Person in a low lunge on a yoga mat at sunset",
  Cardio: "Two people training on treadmills in a gym",
  Strength: "Man curling a barbell in a gym",
  HIIT: "Man training with battle ropes outdoors",
  Pilates: "Woman stretching one leg up on a Pilates reformer",
};

export default function ClassImage({ category, className }: ClassImageProps) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/${category.toLowerCase()}.jpg`}
      alt={altText[category]}
      width={800}
      height={500}
      className={className}
    />
  );
}
