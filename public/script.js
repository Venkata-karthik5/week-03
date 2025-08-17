// Simple navigation handling
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Simple page content switching (for demo purposes)
            const target = this.getAttribute('href').substring(1);
            showPage(target);
        });
    });
    
    function showPage(pageName) {
        const mainContent = document.querySelector('.main-content');
        
        if (pageName === '' || pageName === 'home') {
            mainContent.innerHTML = `
                <div class="home-container">
                    <div class="home-content">
                        <h1 class="main-title">Loc8r</h1>
                        <p class="tagline">Find places to work with Wi-Fi near you!</p>
                        <p class="welcome-message">Welcome to Loc8r!</p>
                        <p class="copyright">© Al Loc8r Application 2025</p>
                    </div>
                </div>
            `;
        } else if (pageName === 'about') {
            mainContent.innerHTML = `
                <div class="about-container">
                    <div class="about-content">
                        <h1>About Loc8r</h1>
                        <p>Loc8r helps you find the best places to work with reliable Wi-Fi connections.</p>
                        <p>Whether you're a digital nomad, remote worker, or just need a good spot to get some work done, Loc8r has you covered.</p>
                    </div>
                </div>
            `;
        } else if (pageName === 'signin') {
            mainContent.innerHTML = `
                <div class="signin-container">
                    <div class="signin-content">
                        <h1>Sign In</h1>
                        <form class="signin-form">
                            <div class="form-group">
                                <label for="email">Email:</label>
                                <input type="email" id="email" name="email" required>
                            </div>
                            <div class="form-group">
                                <label for="password">Password:</label>
                                <input type="password" id="password" name="password" required>
                            </div>
                            <button type="submit" class="signin-btn">Sign In</button>
                        </form>
                    </div>
                </div>
            `;
        } else if (pageName === 'addreview') {
            mainContent.innerHTML = `
                <div class="review-container">
                    <div class="review-content">
                        <h1>Add Review</h1>
                        <form class="review-form">
                            <div class="form-group">
                                <label for="location">Location Name:</label>
                                <input type="text" id="location" name="location" required>
                            </div>
                            <div class="form-group">
                                <label for="rating">Rating:</label>
                                <select id="rating" name="rating" required>
                                    <option value="">Select rating</option>
                                    <option value="5">5 - Excellent</option>
                                    <option value="4">4 - Very Good</option>
                                    <option value="3">3 - Good</option>
                                    <option value="2">2 - Fair</option>
                                    <option value="1">1 - Poor</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="comment">Comment:</label>
                                <textarea id="comment" name="comment" rows="4" required></textarea>
                            </div>
                            <button type="submit" class="review-btn">Submit Review</button>
                        </form>
                    </div>
                </div>
            `;
        }
    }
});
