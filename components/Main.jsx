import React from "react";

function Main() {
  return(
    <main>

      <section id="home" class="hero">
        <div class="hero-content">
            <h1>Summit Sites</h1>
            <p>Elevating your digital presence with cutting-edge web development solutions. We build websites that don't just look amazing – they perform exceptionally.</p>
            <a href="#contact" class="cta-button">Start Your Project</a>
        </div>
      </section>

      <section id="services">
        <h2 class="section-title">Our Services</h2>
        <div class="services-grid">
            <div class="service-card">
                <h3>Custom Web Development</h3>
                <p>Tailored websites built with modern technologies like React, Vue, and Node.js. We create scalable, maintainable solutions that grow with your business.</p>
            </div>
            <div class="service-card">
                <h3>E-Commerce Solutions</h3>
                <p>Powerful online stores that convert visitors into customers. From Shopify customizations to custom e-commerce platforms, we've got you covered.</p>
            </div>
            <div class="service-card">
                <h3>Performance Optimization</h3>
                <p>Lightning-fast websites that rank higher and convert better. We optimize every aspect of your site for speed, SEO, and user experience.</p>
            </div>
            <div class="service-card">
                <h3>Mobile App Development</h3>
                <p>Native and cross-platform mobile applications that deliver exceptional user experiences across all devices and platforms.</p>
            </div>
            <div class="service-card">
                <h3>UI/UX Design</h3>
                <p>Beautiful, intuitive designs that engage users and drive conversions. We create interfaces that are both stunning and highly functional.</p>
            </div>
            <div class="service-card">
                <h3>Maintenance & Support</h3>
                <p>Ongoing support to keep your website secure, updated, and performing at its best. We're your long-term technology partners.</p>
            </div>
        </div>
      </section>

      <section id="portfolio">
        <h2 class="section-title">Featured Work</h2>
        <div class="portfolio-grid">
            <div class="portfolio-item">
                <div class="portfolio-image">TechCorp</div>
                <div class="portfolio-content">
                    <h3>TechCorp Dashboard</h3>
                    <p>A comprehensive analytics dashboard built with React and D3.js, featuring real-time data visualization and interactive charts.</p>
                </div>
            </div>
            <div class="portfolio-item">
                <div class="portfolio-image">StyleHub</div>
                <div class="portfolio-content">
                    <h3>StyleHub E-Commerce</h3>
                    <p>Modern fashion e-commerce platform with advanced filtering, wishlist functionality, and seamless checkout experience.</p>
                </div>
            </div>
            <div class="portfolio-item">
                <div class="portfolio-image">FitTracker</div>
                <div class="portfolio-content">
                    <h3>FitTracker Mobile App</h3>
                    <p>Cross-platform fitness tracking application with workout planning, progress tracking, and social features.</p>
                </div>
            </div>
            <div class="portfolio-item">
                <div class="portfolio-image">EduPlatform</div>
                <div class="portfolio-content">
                    <h3>EduPlatform LMS</h3>
                    <p>Comprehensive learning management system with video streaming, progress tracking, and interactive assessments.</p>
                </div>
            </div>
        </div>
      </section>

      <section id="contact">
        <h2 class="section-title">Get In Touch</h2>
        <div class="contact-form">
            <form>
                <div class="form-group">
                    <label for="name">Name</label>
                    <input type="text" id="name" name="name" required />
                </div>
                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email" required />
                </div>
                <div class="form-group">
                    <label for="project">Project Type</label>
                    <input type="text" id="project" name="project" placeholder="Web Development, Mobile App, etc." />
                </div>
                <div class="form-group">
                    <label for="message">Message</label>
                    <textarea id="message" name="message" placeholder="Tell us about your project..." required></textarea>
                </div>
                <button type="submit" class="submit-btn">Send Message</button>
            </form>
        </div>
      </section>

    </main>
  )
}

export default Main;