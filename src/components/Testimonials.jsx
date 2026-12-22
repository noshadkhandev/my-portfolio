import React from 'react';

const testimonialsData = [
  {
    quote: 'Nowshad delivered our landing page ahead of schedule and it looked better than what we pitched him. Communication was smooth throughout.',
    author: 'Nouman khan',
    role: 'Founder, Studio Loop',
    img: '/man1.jpg',
    width: 160,
    height: 148,
  },
  {
    quote: 'Great attention to detail — the animations feel premium without being distracting. Our bounce rate dropped noticeably after launch.',
    author: 'Ali Raza',
    role: 'Product Manager, Nexbyte',
    img: '/man2.jpg',
    webp: '/client-ali-raza.webp',
    width: 88,
    height: 120,
  },
  {
    quote: 'Very responsive and easy to work with. He explained technical decisions clearly and always hit our deadlines.',
    author: 'Aliyan',
    role: 'Marketing Lead, Brightly',
    img: '/man3.jpg',
    webp: '/client-aliyan.webp',
    width: 88,
    height: 120,
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
       
        <h2 className="section-title">
          What clients <span className="text-grad">say</span>.
        </h2>

        <div className="testimonials-grid">
          {testimonialsData.map((item, index) => (
            <figure key={index} className="testimonial-card glass-card">
              <i className="fa-solid fa-quote-left quote-icon" aria-hidden="true"></i>
              <blockquote>
                <p>{item.quote}</p>
              </blockquote>
              <figcaption className="testimonial-author">
                <picture>
                  {item.webp && <source srcSet={item.webp} type="image/webp" />}
                  <img
                    src={item.img}
                    alt={`Portrait of ${item.author}, ${item.role}`}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <div>
                  <h3>{item.author}</h3>
                  <span>{item.role}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
