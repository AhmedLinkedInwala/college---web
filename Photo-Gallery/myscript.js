 document.addEventListener('DOMContentLoaded', function() {
            // Tab functionality
            const tabs = document.querySelectorAll('.gallery-tab');
            const overviewGallery = document.getElementById('overview-gallery');
            const galleryImages = document.getElementById('gallery-images');
            
            tabs.forEach(tab => {
                tab.addEventListener('click', function() {
                   
                    tabs.forEach(t => t.classList.remove('active'));
                    
                    // Add active class to clicked tab
                    this.classList.add('active');
                    
                    // Show the corresponding gallery
                    if (this.dataset.category === 'overview') {
                        overviewGallery.style.display = 'grid';
                        galleryImages.style.display = 'none';
                    } else {
                        overviewGallery.style.display = 'none';
                        galleryImages.style.display = 'grid';
                    }
                });
            });
            
            // Create a gallery item
            function createGalleryItem(imgSrc, imgAlt) {
                const item = document.createElement('div');
                item.className = 'gallery-item';
                
                const img = document.createElement('img');
                img.src = imgSrc;
                img.alt = imgAlt;
                img.className = 'gallery-img';
                img.loading = 'lazy';
                
                const overlay = document.createElement('div');
                overlay.className = 'gallery-overlay';
                
                const likeBtn = document.createElement('button');
                likeBtn.className = 'like-btn';
                likeBtn.innerHTML = '<i class="far fa-heart"></i><span class="like-count">0</span>';
                

                
                overlay.appendChild(likeBtn);
                item.appendChild(img);
                item.appendChild(overlay);
                
                // Add click event to open lightbox
                item.addEventListener('click', function() {
                    openLightbox(imgSrc, imgAlt, likeBtn.querySelector('.like-count').textContent);
                });
                
                return item;
            }
            
            // Lightbox functionality
            const lightbox = document.getElementById('lightbox');
            const lightboxImg = document.getElementById('lightbox-img');
            const lightboxCaption = document.getElementById('lightbox-caption');
            const lightboxLikeBtn = document.getElementById('lightbox-like-btn');
            const lightboxLikeCount = document.getElementById('lightbox-like-count');
            const closeBtn = document.getElementById('lightbox-close');
            const prevBtn = document.getElementById('prev-btn');
            const nextBtn = document.getElementById('next-btn');
            
            let currentIndex = 0;
            let currentImages = [];
            
            function openLightbox(src, alt, likes) {
                lightboxImg.src = src;
                lightboxCaption.textContent = alt;
                lightboxLikeCount.textContent = likes;
                
                // Determine which gallery is active to set currentImages array
                if (overviewGallery.style.display !== 'none') {
                    currentImages = Array.from(overviewGallery.querySelectorAll('.gallery-img'));
                } else {
                    currentImages = Array.from(galleryContainer.querySelectorAll('.gallery-img'));
                }
                
                currentIndex = currentImages.findIndex(img => img.src.includes(src.split('/').pop()));
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
            
            function closeLightbox() {
                lightbox.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
            
            function navigateLightbox(direction) {
                if (direction === 'prev') {
                    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
                } else {
                    currentIndex = (currentIndex + 1) % currentImages.length;
                }
                
                const newImg = currentImages[currentIndex];
                lightboxImg.src = newImg.src;
                lightboxCaption.textContent = newImg.alt;
                
                // Update like count from the corresponding gallery item
                const galleryItem = newImg.closest('.gallery-item');
                const likeCount = galleryItem.querySelector('.like-count').textContent;
                lightboxLikeCount.textContent = likeCount;
                
                // Update like button state
                const isLiked = galleryItem.querySelector('.like-btn').classList.contains('liked');
                if (isLiked) {
                    lightboxLikeBtn.classList.add('liked');
                    lightboxLikeBtn.querySelector('i').classList.remove('far');
                    lightboxLikeBtn.querySelector('i').classList.add('fas');
                } else {
                    lightboxLikeBtn.classList.remove('liked');
                    lightboxLikeBtn.querySelector('i').classList.remove('fas');
                    lightboxLikeBtn.querySelector('i').classList.add('far');
                }
            }
            
           
                
                // Update the corresponding gallery item's like button
              
            
            closeBtn.addEventListener('click', closeLightbox);
            prevBtn.addEventListener('click', () => navigateLightbox('prev'));
            nextBtn.addEventListener('click', () => navigateLightbox('next'));
            
            // Close lightbox when clicking outside the image
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox) {
                    closeLightbox();
                }
            });
            
            // Keyboard navigation
            document.addEventListener('keydown', function(e) {
                if (lightbox.classList.contains('active')) {
                    if (e.key === 'Escape') {
                        closeLightbox();
                    } else if (e.key === 'ArrowLeft') {
                        navigateLightbox('prev');
                    } else if (e.key === 'ArrowRight') {
                        navigateLightbox('next');
                    }
                }
            });
            
            // Form submission handling (same as before)
            const queryForm = document.querySelector('.query-form');
            if (queryForm) {
                queryForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    const thankYouMessage = document.createElement('div');
                    thankYouMessage.className = 'thank-you-message';
                    thankYouMessage.innerHTML = `
                        <h3>Thank You!</h3>
                        <h4>We'll Contact You as soon as possible</h4>
                    `;
                    
                    this.parentNode.replaceChild(thankYouMessage, this);
                    
                    const style = document.createElement('style');
                    style.textContent = `
                        .thank-you-message {
                            background-color: #f8f9fa;
                            padding: 20px;
                            border-radius: 5px;
                            text-align: center;
                            margin-top: 15px;
                            border: 1px solid #ddd;
                        }
                        .thank-you-message h3 {
                            color: #28a745;
                            margin-bottom: 10px;
                        }
                        .thank-you-message h4 {
                            color: red;
                            margin-bottom: 10px;
                        }
                    `;
                    document.head.appendChild(style);
                });
            }
        });