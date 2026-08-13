/* =========================================================
   IYUNGA SECONDARY SCHOOL WEBSITE
   MODERN & ATTRACTIVE CSS
   ========================================================= */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: "Segoe UI", Arial, sans-serif;
    line-height: 1.6;
    background: #f5f8fc;
    color: #1f2937;
}

:root {
    --blue: #063b6f;
    --blue2: #0877b9;
    --green: #0b8063;
    --yellow: #f5b700;
    --orange: #f47b20;
    --red: #e84a5f;
    --purple: #7547b8;
    --cyan: #0797a6;
    --dark: #102a43;
    --white: #ffffff;
    --light: #f5f8fc;
    --text: #667085;
    --shadow: 0 10px 30px rgba(0,0,0,.08);
    --radius: 15px;
}


/* =========================================================
   TOP BAR
   ========================================================= */

.top-bar {
    background: #03294d;
    color: white;
    font-size: 13px;
}

.top-container {
    max-width: 1200px;
    margin: auto;
    padding: 8px 20px;

    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
}


/* =========================================================
   HEADER
   ========================================================= */

header {
    background: white;
    position: sticky;
    top: 0;
    z-index: 1000;
    box-shadow: 0 3px 20px rgba(0,0,0,.08);
}

.header-container {
    max-width: 1200px;
    margin: auto;

    padding: 15px 25px;

    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
}

.school-logo img {
    width: 80px;
    height: 80px;
    object-fit: contain;

    border-radius: 50%;
    padding: 5px;

    border: 3px solid var(--yellow);
    background: white;
}

.school-title {
    text-align: center;
}

.school-title h1 {
    color: var(--blue);
    font-size: 29px;
    letter-spacing: 1px;
}

.school-title p {
    color: var(--green);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1px;
}


/* =========================================================
   NAVIGATION
   ========================================================= */

nav {
    border-top: 1px solid #eee;
}

nav ul {
    list-style: none;

    display: flex;
    justify-content: center;
    align-items: center;

    flex-wrap: wrap;
}

nav ul li a {
    display: block;

    padding: 13px 14px;

    color: var(--dark);
    text-decoration: none;

    font-size: 14px;
    font-weight: 600;

    transition: .3s;
}

nav ul li a:hover {
    background: var(--blue);
    color: white;
}


/* =========================================================
   HERO
   ========================================================= */

.hero {
    min-height: 620px;

    display: flex;
    align-items: center;
    justify-content: center;

    text-align: center;

    padding: 70px 20px;

    background:
        linear-gradient(
            rgba(3, 42, 77, .78),
            rgba(3, 42, 77, .78)
        ),
        url("images/school-building.jpg");

    background-size: cover;
    background-position: center;
}

.hero-content {
    max-width: 850px;
    color: white;
}

.welcome {
    color: var(--yellow);
    font-weight: bold;
    letter-spacing: 4px;
    margin-bottom: 10px;
}

.hero h2 {
    font-size: 58px;
    line-height: 1.1;
    letter-spacing: 2px;
    margin-bottom: 20px;
}

.hero-description {
    max-width: 700px;
    margin: auto;

    font-size: 18px;
    color: #f1f5f9;

    line-height: 1.8;
}

.hero-buttons {
    margin-top: 30px;

    display: flex;
    justify-content: center;
    gap: 15px;
    flex-wrap: wrap;
}

.btn {
    display: inline-block;

    padding: 13px 28px;

    border-radius: 30px;

    text-decoration: none;
    font-weight: bold;

    transition: .3s;
}

.primary-btn {
    background: var(--yellow);
    color: #111;
}

.secondary-btn {
    background: white;
    color: var(--blue);
}

.btn:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 25px rgba(0,0,0,.2);
}


/* =========================================================
   QUICK INFORMATION
   HORIZONTAL
   ========================================================= */

.quick-info {
    background: white;
    padding: 40px 20px;
}

.quick-container {
    max-width: 1150px;
    margin: auto;

    display: grid;
    grid-template-columns: repeat(4, 1fr);

    gap: 18px;
}

.quick-card {
    padding: 25px 18px;

    text-align: center;

    border-radius: var(--radius);

    background: white;

    box-shadow: var(--shadow);

    border-top: 5px solid var(--blue);

    transition: .3s;
}

.quick-card:nth-child(2) {
    border-color: var(--green);
}

.quick-card:nth-child(3) {
    border-color: var(--yellow);
}

.quick-card:nth-child(4) {
    border-color: var(--purple);
}

.quick-card:hover {
    transform: translateY(-8px);
}

.quick-icon {
    font-size: 35px;
    margin-bottom: 10px;
}

.quick-card h3 {
    color: var(--blue);
    font-size: 17px;
    margin-bottom: 7px;
}

.quick-card p {
    color: var(--text);
    font-size: 13px;
}


/* =========================================================
   GENERAL SECTION
   ========================================================= */

.section {
    padding: 85px 20px;
}

.container {
    max-width: 1150px;
    margin: auto;
}

.section-heading {
    text-align: center;
    max-width: 800px;
    margin: 0 auto 50px;
}

.section-heading span {
    color: var(--orange);
    font-size: 13px;
    font-weight: bold;
    letter-spacing: 2px;
}

.section-heading h2 {
    color: var(--blue);
    font-size: 35px;
    margin: 7px 0 12px;
}

.heading-line {
    width: 65px;
    height: 4px;
    background: var(--yellow);
    border-radius: 20px;
    margin: auto;
}

.section-heading p {
    color: var(--text);
    margin-top: 15px;
}


/* =========================================================
   ABOUT
   ========================================================= */

.about-content {
    display: grid;
    grid-template-columns: 1fr 1fr;

    gap: 45px;
    align-items: center;
}

.about-image img {
    width: 100%;
    height: 370px;

    object-fit: cover;

    border-radius: 18px;

    box-shadow: var(--shadow);
}

.about-text h3 {
    color: var(--blue);
    font-size: 27px;
    margin-bottom: 15px;
}

.about-text p {
    color: var(--text);
    margin-bottom: 15px;
}


/* =========================================================
   VISION & MISSION
   HORIZONTAL
   ========================================================= */

.vision-mission {
    padding: 70px 20px;

    background: linear-gradient(
        135deg,
        #063b6f,
        #0877b9
    );
}

.vm-container {
    max-width: 1100px;
    margin: auto;

    display: grid;
    grid-template-columns: 1fr 1fr;

    gap: 25px;
}

.vm-card {
    padding: 35px;

    border-radius: 18px;

    background: white;

    box-shadow: 0 15px 35px rgba(0,0,0,.15);
}

.vm-card h2 {
    color: var(--blue);
    margin: 10px 0;
}

.vm-card p {
    color: var(--text);
}

.vm-icon {
    font-size: 40px;
}

.vision {
    border-left: 6px solid var(--yellow);
}

.mission {
    border-left: 6px solid var(--green);
}


/* =========================================================
   OBJECTIVES
   HORIZONTAL GRID
   ========================================================= */

.objectives-section {
    background: #f5f8fc;
}

.objectives-grid {
    display: grid;

    grid-template-columns: repeat(3, 1fr);

    gap: 22px;
}

.objective-card {
    background: white;

    padding: 27px;

    border-radius: var(--radius);

    box-shadow: var(--shadow);

    position: relative;

    overflow: hidden;

    transition: .3s;
}

.objective-card:hover {
    transform: translateY(-7px);
}

.objective-card span {
    position: absolute;

    right: 15px;
    top: 10px;

    font-size: 35px;

    font-weight: bold;

    color: #e7edf5;
}

.objective-card h3 {
    color: var(--blue);
    margin-bottom: 8px;
}

.objective-card p {
    color: var(--text);
    font-size: 14px;
}


/* Different colours */

.objective-card:nth-child(1) {
    border-top: 5px solid var(--blue);
}

.objective-card:nth-child(2) {
    border-top: 5px solid var(--green);
}

.objective-card:nth-child(3) {
    border-top: 5px solid var(--yellow);
}

.objective-card:nth-child(4) {
    border-top: 5px solid var(--orange);
}

.objective-card:nth-child(5) {
    border-top: 5px solid var(--purple);
}

.objective-card:nth-child(6) {
    border-top: 5px solid var(--cyan);
}


/* =========================================================
   ACADEMICS
   HORIZONTAL SUBJECTS
   ========================================================= */

.academic-section {
    background: white;
}

.section-intro {
    text-align: center;

    max-width: 750px;
    margin: -20px auto 35px;

    color: var(--text);
}

.subjects-grid {
    display: grid;

    grid-template-columns: repeat(4, 1fr);

    gap: 15px;
}

.subject {
    padding: 22px 15px;

    text-align: center;

    background: #f8fafc;

    border-radius: 12px;

    box-shadow: 0 5px 18px rgba(0,0,0,.06);

    font-size: 30px;

    transition: .3s;

    border-bottom: 4px solid var(--blue);
}

.subject h3 {
    font-size: 15px;
    color: var(--dark);
    margin-top: 7px;
}

.subject:hover {
    transform: translateY(-6px);
}


/* Different subject colours */

.subject:nth-child(1) {
    border-color: var(--blue);
}

.subject:nth-child(2) {
    border-color: var(--green);
}

.subject:nth-child(3) {
    border-color: var(--orange);
}

.subject:nth-child(4) {
    border-color: var(--red);
}

.subject:nth-child(5) {
    border-color: var(--purple);
}

.subject:nth-child(6) {
    border-color: var(--cyan);
}

.subject:nth-child(7) {
    border-color: var(--yellow);
}

.subject:nth-child(8) {
    border-color: var(--blue2);
}


/* Academic activities */

.academic-activities {
    margin-top: 45px;

    padding: 30px;

    border-radius: 15px;

    background: #eef7f4;

    border-left: 5px solid var(--green);
}

.academic-activities h3 {
    color: var(--green);
    margin-bottom: 15px;
}

.academic-activities ul {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;

    list-style: none;
}

.academic-activities li {
    background: white;

    padding: 10px 17px;

    border-radius: 30px;

    color: var(--dark);

    font-size: 13px;

    box-shadow: 0 4px 12px rgba(0,0,0,.06);
}


/* =========================================================
   FACILITIES
   HORIZONTAL
   ========================================================= */

.facilities-grid {
    display: grid;

    grid-template-columns: repeat(3, 1fr);

    gap: 22px;
}

.facility-card {
    background: white;

    padding: 30px 25px;

    border-radius: 16px;

    text-align: center;

    box-shadow: var(--shadow);

    transition: .3s;

    border-top: 5px solid var(--blue);
}

.facility-card:hover {
    transform: translateY(-8px);
}

.facility-icon {
    width: 65px;
    height: 65px;

    margin: auto auto 15px;

    display: flex;
    align-items: center;
    justify-content: center;

    border-radius: 50%;

    background: #edf5ff;

    font-size: 30px;
}

.facility-card h3 {
    color: var(--blue);
    margin-bottom: 8px;
}

.facility-card p {
    color: var(--text);
    font-size: 14px;
}

.facility-card:nth-child(2) {
    border-color: var(--red);
}

.facility-card:nth-child(3) {
    border-color: var(--yellow);
}

.facility-card:nth-child(4) {
    border-color: var(--purple);
}

.facility-card:nth-child(5) {
    border-color: var(--green);
}

.facility-card:nth-child(6) {
    border-color: var(--orange);
}


/* =========================================================
   UNIFORM
   ========================================================= */

.uniform-section {
    padding: 80px 20px;

    background: #fff8e6;
}

.uniform-content {
    max-width: 1050px;
    margin: auto;

    display: grid;
    grid-template-columns: 1fr 1fr;

    gap: 40px;

    align-items: center;
}

.uniform-image img {
    width: 100%;
    height: 350px;

    object-fit: cover;

    border-radius: 18px;

    box-shadow: var(--shadow);
}

.uniform-details {
    background: white;

    padding: 35px;

    border-radius: 18px;

    box-shadow: var(--shadow);
}

.uniform-details h3 {
    color: var(--blue);
    font-size: 25px;
    margin-bottom: 12px;
}

.uniform-details p {
    color: var(--text);
}

.uniform-details ul {
    margin-top: 20px;

    display: grid;
    grid-template-columns: 1fr 1fr;

    gap: 10px;

    list-style: none;
}

.uniform-details li {
    background: #f5f8fc;

    padding: 10px;

    border-radius: 7px;

    font-size: 13px;
}


/* =========================================================
   ADMISSIONS
   ========================================================= */

.admission-section {
    background: white;
}

.admission-content {
    display: grid;

    grid-template-columns: 1fr 1fr;

    gap: 30px;
}

.admission-text,
.admission-box {
    padding: 35px;

    border-radius: 18px;

    box-shadow: var(--shadow);
}

.admission-text {
    background: #f5f8fc;
}

.admission-text h3 {
    color: var(--blue);
    font-size: 25px;
}

.admission-text ul {
    margin: 20px 0;

    padding-left: 20px;
}

.admission-text li {
    margin-bottom: 8px;
    color: var(--text);
}

.admission-box {
    text-align: center;

    background: linear-gradient(
        135deg,
        #063b6f,
        #0b8063
    );

    color: white;
}

.admission-icon {
    font-size: 50px;
}

.admission-box h3 {
    color: white;
    font-size: 25px;
}

.admission-box p {
    color: #e8f1f7;
    margin: 15px 0 25px;
}

.download-btn {
    display: inline-block;

    padding: 12px 20px;

    background: var(--yellow);

    color: #111;

    text-decoration: none;

    border-radius: 25px;

    font-weight: bold;
}


/* =========================================================
   STUDENT LIFE
   HORIZONTAL
   ========================================================= */

.student-life-grid {
    display: grid;

    grid-template-columns: repeat(4, 1fr);

    gap: 20px;
}

.life-card {
    padding: 30px 20px;

    text-align: center;

    background: white;

    border-radius: 16px;

    box-shadow: var(--shadow);

    transition: .3s;

    border-bottom: 5px solid var(--blue);
}

.life-card:hover {
    transform: translateY(-8px);
}

.life-icon {
    font-size: 42px;
    margin-bottom: 10px;
}

.life-card h3 {
    color: var(--blue);
    margin-bottom: 8px;
}

.life-card p {
    color: var(--text);
    font-size: 13px;
}

.life-card:nth-child(1) {
    border-color: var(--green);
}

.life-card:nth-child(2) {
    border-color: var(--purple);
}

.life-card:nth-child(3) {
    border-color: var(--orange);
}

.life-card:nth-child(4) {
    border-color: var(--yellow);
}


/* =========================================================
   RULES
   ========================================================= */

.rules-section {
    padding: 85px 20px;

    background: linear-gradient(
        135deg,
        #f0f7ff,
        #ffffff
    );
}

.rules-container {
    max-width: 950px;
    margin: auto;

    background: white;

    padding: 35px;

    border-radius: 18px;

    box-shadow: var(--shadow);
}

.rules-intro h3 {
    color: var(--blue);
    font-size: 25px;
}

.rules-intro p {
    color: var(--text);
    margin-bottom: 25px;
}

.rules-container ol {
    display: grid;

    grid-template-columns: 1fr 1fr;

    gap: 12px 30px;

    padding-left: 25px;
}

.rules-container li {
    color: var(--dark);
    padding: 8px;
}


/* =========================================================
   NEWS
   HORIZONTAL
   ========================================================= */

.news-section {
    background: white;
}

.news-grid {
    display: grid;

    grid-template-columns: repeat(3, 1fr);

    gap: 25px;
}

.news-card {
    background: white;

    border-radius: 15px;

    overflow: hidden;

    box-shadow: var(--shadow);

    transition: .3s;
}

.news-card:hover {
    transform: translateY(-8px);
}

.news-image img {
    width: 100%;
    height: 210px;

    object-fit: cover;
}

.news-content {
    padding: 22px;
}

.news-date {
    color: var(--orange);

    font-size: 11px;

    font-weight: bold;

    letter-spacing: 1px;
}

.news-content h3 {
    color: var(--blue);
    margin: 8px 0;
}

.news-content p {
    color: var(--text);
    font-size: 14px;
}


/* =========================================================
   GALLERY
   HORIZONTAL
   ========================================================= */

.gallery-section {
    padding: 85px 20px;

    background: #f5f8fc;
}

.gallery-grid {
    display: grid;

    grid-template-columns: repeat(3, 1fr);

    gap: 18px;
}

.gallery-item {
    height: 240px;

    overflow: hidden;

    border-radius: 15px;

    box-shadow: var(--shadow);
}

.gallery-item img {
    width: 100%;
    height: 100%;

    object-fit: cover;

    transition: .5s;
}

.gallery-item:hover img {
    transform: scale(1.08);
}


/* =========================================================
   ADMINISTRATION
   ========================================================= */

.administration-grid {
    display: grid;

    grid-template-columns: repeat(3, 1fr);

    gap: 25px;
}

.admin-card {
    padding: 30px;

    text-align: center;

    background: white;

    border-radius: 15px;

    box-shadow: var(--shadow);

    border-top: 5px solid var(--blue);

    transition: .3s;
}

.admin-card:hover {
    transform: translateY(-7px);
}

.admin-icon {
    font-size: 45px;
    margin-bottom: 10px;
}

.admin-card h3 {
    color: var(--blue);
}

.admin-card p {
    color: var(--text);
}


/* =========================================================
   CONTACT
   ========================================================= */

.contact-section {
    padding: 85px 20px;

    background: linear-gradient(
        135deg,
        #eaf5ff,
        #ffffff
    );
}

.contact-wrapper {
    max-width: 1050px;
    margin: auto;

    display: grid;

    grid-template-columns: .9fr 1.1fr;

    background: white;

    border-radius: 18px;

    overflow: hidden;

    box-shadow: 0 15px 40px rgba(0,0,0,.1);
}

.contact-details {
    padding: 40px;

    background: linear-gradient(
        145deg,
        #063b6f,
        #0877b9
    );

    color: white;
}

.contact-details h3 {
    color: white;

    font-size: 25px;

    margin-bottom: 30px;
}

.contact-item {
    display: flex;

    gap: 15px;

    margin-bottom: 25px;
}

.contact-item > span {
    width: 45px;
    height: 45px;

    min-width: 45px;

    display: flex;

    align-items: center;
    justify-content: center;

    border-radius: 50%;

    background: var(--yellow);

    font-size: 20px;
}

.contact-item h4 {
    color: white;
    margin-bottom: 3px;
}

.contact-item p {
    color: #dbeafe;
    font-size: 13px;
}

.contact-form {
    padding: 40px;
}

.contact-form h3 {
    color: var(--blue);
    font-size: 25px;
    margin-bottom: 20px;
}

.contact-form label {
    display: block;

    margin-bottom: 6px;

    font-weight: 600;

    color: var(--dark);

    font-size: 14px;
}

.contact-form input,
.contact-form textarea {
    width: 100%;

    padding: 13px 15px;

    margin-bottom: 17px;

    border: 1px solid #d7dee7;

    border-radius: 8px;

    background: #f9fbfd;

    font-family: inherit;

    outline: none;
}

.contact-form input:focus,
.contact-form textarea:focus {
    border-color: var(--blue);

    background: white;

    box-shadow: 0 0 0 3px rgba(6,59,111,.08);
}

.contact-form textarea {
    resize: vertical;
}

.contact-form button {
    width: 100%;

    padding: 14px;

    border: none;

    border-radius: 8px;

    background: var(--blue);

    color: white;

    font-size: 15px;

    font-weight: bold;

    cursor: pointer;

    transition: .3s;
}

.contact-form button:hover {
    background: var(--green);
}


/* =========================================================
   FOOTER
   ========================================================= */

footer {
    background: #041d34;

    color: white;

    padding: 55px 20px 20px;
}

.footer-container {
    max-width: 1150px;
    margin: auto;

    display: grid;

    grid-template-columns: 1.5fr 1fr 1fr 1fr;

    gap: 35px;
}

.footer-about h2 {
    color: white;
    font-size: 20px;
}

.footer-about p {
    color: #b9c6d4;
    margin-top: 10px;
}

.footer-links {
    display: flex;

    flex-direction: column;

    gap: 8px;
}

.footer-links h3,
.footer-contact h3 {
    color: var(--yellow);
    margin-bottom: 8px;
}

.footer-links a {
    color: #cbd5e1;

    text-decoration: none;

    font-size: 14px;

    transition: .3s;
}

.footer-links a:hover {
    color: var(--yellow);
    padding-left: 5px;
}

.footer-contact p {
    color: #cbd5e1;
    font-size: 14px;
    margin-bottom: 8px;
}

.copyright {
    max-width: 1150px;

    margin: 40px auto 0;

    padding-top: 20px;

    border-top: 1px solid rgba(255,255,255,.12);

    text-align: center;

    color: #94a3b8;

    font-size: 13px;
}


/* =========================================================
   TABLET
   ========================================================= */

@media (max-width: 950px) {

    .quick-container {
        grid-template-columns: repeat(2, 1fr);
    }

    .objectives-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .subjects-grid {
        grid-template-columns: repeat(3, 1fr);
    }

    .facilities-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .student-life-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .news-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .gallery-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .administration-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .footer-container {
        grid-template-columns: repeat(2, 1fr);
    }

}


/* =========================================================
   MOBILE
   ========================================================= */

@media (max-width: 650px) {

    .top-container {
        flex-direction: column;
        gap: 3px;
    }

    .header-container {
        flex-direction: column;
    }

    .school-title h1 {
        font-size: 22px;
    }

    nav ul {
        flex-direction: column;
    }

    nav ul li {
        width: 100%;
        text-align: center;

        border-bottom: 1px solid #eee;
    }

    .hero {
        min-height: 550px;
    }

    .hero h2 {
        font-size: 36px;
    }

    .hero-description {
        font-size: 15px;
    }

    .quick
