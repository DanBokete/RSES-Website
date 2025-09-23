import React from "react";
import { Carousel } from "react-bootstrap";

const imageModules = import.meta.glob('../assets/gallery/*.{jpg,jpeg,png}', { eager: true });

const galleryItems = Object.entries(imageModules)
  .map(([path, module]) => {
    const filenameWithExt = path.split('/').pop();
    const filename = filenameWithExt.replace(/\.[^/.]+$/, '');
    const match = filename.match(/^(\d+)-(.*)/);

    const order = match ? parseInt(match[1], 10) : Infinity;
    const rawTitle = match ? match[2] : filename;

    const title = rawTitle
      .replace(/[-_]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    return {
      order,
      src: module.default,
      title,
    };
  })
  .sort((a, b) => a.order - b.order);

function Gallery() {
  return (
    <div className="gallery-section w-100">
      <Carousel
        variant="dark"
        fade
        interval={10000}
        pause="hover"
        className="shadow"
      >
        {galleryItems.map((img, index) => (
          <Carousel.Item key={index}>
            <a href="#"><img
              className="d-block w-100 gallery-image"
              src={img.src}
              alt={img.title}
            /></a>
            <Carousel.Caption>
              <h5>{img.title}</h5>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
}

export default Gallery;
