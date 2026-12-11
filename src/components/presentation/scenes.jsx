import { PORTFOLIO, PORTFOLIO_CATEGORIES } from "../../data/portfolio";
import { getResponsiveImage } from "../../utils/image.utils";
import { Carousel } from "../common/carousel";

export function Scenes() {
  const images = PORTFOLIO.filter((item) =>
    item.categories.includes(PORTFOLIO_CATEGORIES.PROJECT_TYPES.SCENE)
  )
    .flatMap((item) => (Array.isArray(item.media) ? item.media : [item.media]))
    .filter((media) => typeof media === "string" && media.startsWith("img/"))
    .map((media) => ({
      src: getResponsiveImage(media.replace("img/", "")),
      alt: "Photo de scène",
    }));

  if (images.length === 0) return null;

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary mb-4 font-tomarik">
            Sur scène
          </h2>
          <div className="w-16 h-1 bg-secondary mx-auto" />
        </div>

        <div className="aspect-video max-w-3xl mx-auto rounded-lg overflow-hidden shadow-xl">
          <Carousel images={images} />
        </div>
      </div>
    </section>
  );
}
