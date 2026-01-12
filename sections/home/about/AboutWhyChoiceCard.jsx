import PropTypes from "prop-types";
import { Card } from "../../../components/ui/card";
import Image from "next/image";

const icons = [
  "/assets/icons/about-icon-1.svg",
  "/assets/icons/about-icon-2.svg",
  "/assets/icons/about-icon-3.svg",
  "/assets/icons/about-icon-4.svg",
];

AboutWhyChoiceCard.propTypes = {
  description: PropTypes.string,
  index: PropTypes.number,
};

function AboutWhyChoiceCard({ description, index }) {
  return (
    <Card className="py-6 flex items-center justify-center rounded-xl border-none bg-red-50">
      <div className="flex flex-col items-center justify-center gap-4">
        <Image src={icons[index]} alt="icon" width={42} height={42} />

        <p className="font-medium text-fluid-lg text-center">{description}</p>
      </div>
    </Card>
  );
}

export default AboutWhyChoiceCard;
