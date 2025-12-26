import React from 'react'
import { assets, dummyTestimonial } from '../../assets/assets'

const TestimonialSection = () => {
  return (
    <div className="pb-14 px-8 md:px-0 max-w-7xl mx-auto">
      
      <h2 className="text-3xl md:text-4xl font-medium text-gray-800 text-center">
        Testimonials
      </h2>

      <p className="md:text-base text-sm text-gray-500 mt-3 text-center max-w-3xl mx-auto">
        Hear from our learners as they share their journeys of transformation,
        success, and how our platform has made a difference in their lives
      </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 justify-items-center">

        {dummyTestimonial.map((testimonial, index) => (
          <div
            key={index}
            className="w-full max-w-xs text-sm border border-gray-500/30
                       rounded-lg bg-white shadow-[0px_4px_15px_0px]
                       shadow-black/5 overflow-hidden"
          >
            <div className="flex items-center gap-4 px-4 py-3 bg-gray-500/10">
              <img
                className="h-10 w-10 rounded-full object-cover"
                src={testimonial.image}
                alt={testimonial.name}
              />
              <div>
                <h1 className="text-sm font-medium text-gray-800">
                  {testimonial.name}
                </h1>
                <p className="text-xs text-gray-800/80">
                  {testimonial.role}
                </p>
              </div>
            </div>

            <div className="p-4">
              <div className="flex gap-1 justify-center">
                {[...Array(5)].map((_, i) => (
                  <img
                    key={i}
                    className="h-4"
                    src={
                      i < Math.floor(testimonial.rating)
                        ? assets.star
                        : assets.star_blank
                    }
                    alt="star"
                  />
                ))}
              </div>

              <p className="text-xs text-gray-500 mt-3 text-center">
                {testimonial.feedback}
              </p>
            </div>
            <a href='#'>Read More</a>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TestimonialSection
