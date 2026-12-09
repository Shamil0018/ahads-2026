import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/PageHeader";

// Imports for speaker images
import imgAldroubi from "@/assets/Akraum Aldroubi.jpeg";
import imgBarbieri from "@/assets/Davide Barbieri.jpeg";
import imgBehera from "@/assets/Biswaranjan Behera.jpg";
import imgBhandari from "@/assets/Ayush Bhandari.jpeg";
import imgGarg from "@/assets/Rahul Garg.jpg";
import imgGhosh from "@/assets/Abhishek Ghosh.png";
import imgKrahmer from "@/assets/Felix Krahmer.jpg";
import imgParhi from "@/assets/Rahul Parhi.webp";
import imgPereverzyev from "@/assets/Sergei Pereverzyev.jpeg";
import imgSriperumbudur from "@/assets/Bharath Sriperumbudur.jpg";
import imgSun from "@/assets/Qiyu Sun.jpg";
import imgThangavelu from "@/assets/S. Thangavelu.jpg";
import imgUllrich from "@/assets/Mario Ullrich.jpg";
import imgZhou from "@/assets/Dingxuan Zhou.webp";

export const Route = createFileRoute("/speakers")({
  head: () => ({
    meta: [
      { title: "Speakers · AHA & DS 2026" },
      { name: "description", content: "Invited speakers for AHA & DS 2026." },
    ],
  }),
  component: SpeakersPage,
});

const speakers = [
  {
    name: "Akram Aldroubi",
    affiliation: "Vanderbilt University, USA",
    image: imgAldroubi,
  },
  {
    name: "Davide Barbieri",
    affiliation: "Universidad Autónoma de Madrid, Spain",
    image: imgBarbieri,
  },
  {
    name: "Biswaranjan Behera",
    affiliation: "ISI Kolkata, India",
    image: imgBehera,
  },
  {
    name: "Ayush Bhandari",
    affiliation: "Imperial College London, UK",
    image: imgBhandari,
  },
  {
    name: "Rahul Garg",
    affiliation: "IISER Bhopal, India",
    image: imgGarg,
  },
  {
    name: "Abhishek Ghosh",
    affiliation: "IIT Madras, India",
    image: imgGhosh,
  },
  {
    name: "Felix Krahmer",
    affiliation: "TU Darmstadt, Germany",
    image: imgKrahmer,
  },
  {
    name: "Rahul Parhi",
    affiliation: "University of California San Diego, USA",
    image: imgParhi,
  },
  {
    name: "Sergei Pereverzyev",
    affiliation: "Johann Radon Institute, Austria",
    image: imgPereverzyev,
  },
  {
    name: "Bharath Sriperumbudur",
    affiliation: "Pennsylvania State University, USA",
    image: imgSriperumbudur,
  },
  {
    name: "Qiyu Sun",
    affiliation: "University of Central Florida, USA",
    image: imgSun,
  },
  {
    name: "S. Thangavelu",
    affiliation: "IISc Bangalore, India",
    image: imgThangavelu,
  },
  {
    name: "Mario Ullrich",
    affiliation: "Johannes Kepler University Linz, Austria",
    image: imgUllrich,
  },
  {
    name: "Ding-Xuan Zhou",
    affiliation: "University of Sydney, Australia",
    image: imgZhou,
  },
];

function SpeakersPage() {
  return (
    <div className="container-prose py-20">
      <PageHeader eyebrow="Invited Speakers" title="Speakers" />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-y-12 gap-x-6 mt-16 justify-items-center">
        {speakers.map((speaker, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border border-border shadow-sm flex items-center justify-center bg-muted mb-3.5 relative group">
              {speaker.image ? (
                <img
                  src={speaker.image}
                  alt={speaker.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-accent/10 text-primary font-serif font-bold text-xl sm:text-2xl">
                  {speaker.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
              )}
            </div>
            <h3 className="font-serif text-lg font-semibold text-foreground text-center leading-snug">
              {speaker.name}
            </h3>
            <p className="text-sm text-muted-foreground text-center mt-1.5 leading-tight max-w-[130px]">
              {speaker.affiliation}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
