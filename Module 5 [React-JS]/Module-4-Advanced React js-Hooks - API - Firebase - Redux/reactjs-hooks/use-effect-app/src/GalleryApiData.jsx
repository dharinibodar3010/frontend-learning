import React,{useState,useEffect} from 'react'
export default function GalleryApiData() {
 const [galleryImages, setData] = useState([]);   
 const [selectedImage, setSelectedImage] = useState(null);

        useEffect(()=>{
            // fetch('https://jsonplaceholder.typicode.com/users')
            fetch('https://jsonplaceholder.typicode.com/photos')
            .then((response)=>response.json())
            .then((data)=>setData(data))        
        },[])


  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    setSelectedImage((current) => {
      const index = galleryImages.findIndex(
        img => img.id === current.id
      );
      return galleryImages[(index + 1) % galleryImages.length];
    });
  };

  const prevImage = () => {
    setSelectedImage((current) => {
      const index = galleryImages.findIndex(
        img => img.id === current.id
      );
      return galleryImages[
        (index - 1 + galleryImages.length) % galleryImages.length
      ];
    });
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedImage) return;

      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedImage]);

  return (
   <div className="container py-5">

      {/* Gallery Heading */}
      <div className="text-center mb-5">
        <h2 className="fw-bold display-5">My Image Gallery</h2>
        <p className="text-muted">
          Explore beautiful images with lightbox effects
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="row g-4">

        {galleryImages.map((image) => (

          <div className="col-lg-3 col-md-4 col-sm-6" key={image.id}>

            <div
              className="gallery-card"
              onClick={() => openLightbox(image)}
            >

              <img
                src={image.url}
                alt={image.title}
                className="img-fluid gallery-img"
              />

              <div className="gallery-overlay">
                <div>
                  <h5>{image.title}</h5>
                
                </div>

                <i className="bi bi-zoom-in zoom-icon"></i>
              </div>

            </div>

          </div>

        ))}

      </div>

      {/* Lightbox */}
      {selectedImage && (

        <div
          className="lightbox"
          onClick={closeLightbox}
        >

          <button
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close gallery"
          >
            <i className="bi bi-x-lg"></i>
          </button>

          <button
            className="lightbox-nav prev"
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            aria-label="Previous image"
          >
            <i className="bi bi-chevron-left"></i>
          </button>

          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >

            <img
              src={selectedImage.url}
              alt={selectedImage.title}
              className="lightbox-img"
            />

            <div className="lightbox-caption">
              <h5>{selectedImage.title}</h5>
              <p>
                {selectedImage.category} |
                {' '}
                {galleryImages.findIndex(
                  img => img.id === selectedImage.id
                ) + 1} / {galleryImages.length}
              </p>
            </div>

          </div>

          <button
            className="lightbox-nav next"
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            aria-label="Next image"
          >
            <i className="bi bi-chevron-right"></i>
          </button>

        </div>

      )}

    </div>
  )
}
