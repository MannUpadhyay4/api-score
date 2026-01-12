-- Database Schema for Faculty Self-Assessment System (Updated)

-- Users Table (Faculty, HoD, Dean, VC)
CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL, -- 'FACULTY', 'HOD', 'DEAN', 'VC', 'USER'
    department VARCHAR(100),
    designation VARCHAR(100),
    joining_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    locked BOOLEAN DEFAULT false,
    enabled BOOLEAN DEFAULT false
);

-- Faculty Profile
CREATE TABLE faculty_profiles (
    profile_id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(user_id),
    qualifications VARCHAR(255),
    present_designation VARCHAR(100),
    pay_scale VARCHAR(100),
    gross_pay DECIMAL(10,2),
    specialization TEXT,
    current_interest TEXT
);

-- Assessment Forms (Main form for each year)
CREATE TABLE assessment_forms (
    form_id SERIAL PRIMARY KEY,
    faculty_id INTEGER REFERENCES users(user_id),
    academic_year VARCHAR(20), -- e.g., "2022-2023"
    status VARCHAR(50) DEFAULT 'draft', -- draft, submitted, hod_review, dean_review, vc_review, completed
    total_api_score DECIMAL(10,2) DEFAULT 0,
    faculty_submitted_at TIMESTAMP,
    hod_reviewed_at TIMESTAMP,
    dean_reviewed_at TIMESTAMP,
    vc_reviewed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Courses Taught (Item 12.1 and 12.2)
CREATE TABLE courses_taught (
    course_id SERIAL PRIMARY KEY,
    form_id INTEGER REFERENCES assessment_forms(form_id),
    semester VARCHAR(20), -- 'odd' or 'even'
    course_code VARCHAR(50),
    course_title VARCHAR(255),
    contact_hours_per_week INTEGER,
    scheduled_hours INTEGER,
    engaged_hours INTEGER,
    self_api_score DECIMAL(5,2),
    hod_api_score DECIMAL(5,2),
    hod_remarks TEXT,
    knowledge_resources_consulted TEXT,
    knowledge_resources_prescribed TEXT,
    additional_resources_provided TEXT,
    innovative_teaching_methods TEXT,
    syllabus_modifications TEXT,
    beyond_syllabus_coverage TEXT
);

-- UG Project Guidance (Item 12.3)
CREATE TABLE ug_projects_guidance (
    ug_project_id SERIAL PRIMARY KEY,
    form_id INTEGER REFERENCES assessment_forms(form_id),
    num_projects INTEGER,
    num_students INTEGER
);

-- Examination Duties (Item 12.4)
CREATE TABLE examination_duties (
    duty_id SERIAL PRIMARY KEY,
    form_id INTEGER REFERENCES assessment_forms(form_id),
    activity_type VARCHAR(50), -- 'Q_PAPER_SET', 'EVALUATED', 'PRACTICAL_EXAM', 'INVIGILATION'
    class_type VARCHAR(50), -- 'UG', 'PG'
    t1_count INTEGER,
    t2_count INTEGER,
    t3_count INTEGER,
    allotted_count INTEGER,
    performed_count INTEGER
);

-- Training Programs (Item 11)
CREATE TABLE training_programs (
    program_id SERIAL PRIMARY KEY,
    form_id INTEGER REFERENCES assessment_forms(form_id),
    title VARCHAR(255),
    start_date DATE,
    end_date DATE,
    duration_days INTEGER,
    sponsoring_agency VARCHAR(255),
    organization VARCHAR(255),
    place VARCHAR(255),
    participation_type VARCHAR(50), -- 'attended' or 'organized'
    role VARCHAR(100), -- organizer role if applicable
    self_api_score DECIMAL(5,2),
    hod_api_score DECIMAL(5,2),
    hod_remarks TEXT
);

-- Research Papers (Item 14)
CREATE TABLE research_papers (
    paper_id SERIAL PRIMARY KEY,
    form_id INTEGER REFERENCES assessment_forms(form_id),
    title TEXT,
    publication_reference TEXT,
    publication_type VARCHAR(10), -- IJ, NJ, IC, NC, etc.
    impact_factor DECIMAL(5,2),
    is_indexed BOOLEAN DEFAULT FALSE,
    self_api_score DECIMAL(5,2),
    hod_api_score DECIMAL(5,2),
    hod_remarks TEXT
);

-- Paper Authors
CREATE TABLE paper_authors (
    author_id SERIAL PRIMARY KEY,
    paper_id INTEGER REFERENCES research_papers(paper_id),
    name VARCHAR(255) NOT NULL,
    author_order INTEGER NOT NULL,
    role VARCHAR(50) -- 'FIRST', 'CORRESPONDING', 'SUPERVISOR', 'MENTOR', 'OTHER'
);

-- Books and Chapters (Item 15)
CREATE TABLE books_chapters (
    book_id SERIAL PRIMARY KEY,
    form_id INTEGER REFERENCES assessment_forms(form_id),
    type VARCHAR(20), -- 'book' or 'chapter'
    title VARCHAR(255),
    publisher VARCHAR(255),
    publisher_level VARCHAR(50), -- 'international', 'national', 'local'
    isbn_issn VARCHAR(50),
    is_peer_reviewed BOOLEAN DEFAULT FALSE,
    self_api_score DECIMAL(5,2),
    hod_api_score DECIMAL(5,2)
);

-- Book Authors
CREATE TABLE book_authors (
    author_id SERIAL PRIMARY KEY,
    book_id INTEGER REFERENCES books_chapters(book_id),
    name VARCHAR(255) NOT NULL,
    author_order INTEGER NOT NULL,
    role VARCHAR(50) -- 'FIRST', 'OTHER'
);


-- Research Projects (Item 16)
CREATE TABLE research_projects (
    project_id SERIAL PRIMARY KEY,
    form_id INTEGER REFERENCES assessment_forms(form_id),
    title VARCHAR(255),
    sponsoring_agency VARCHAR(255),
    duration VARCHAR(100),
    sanction_date DATE,
    status VARCHAR(50), -- ongoing, completed
    amount_sanctioned DECIMAL(12,2),
    project_type VARCHAR(50), -- research or consultancy
    self_api_score DECIMAL(5,2),
    hod_api_score DECIMAL(5,2)
);

-- Project Investigators
CREATE TABLE project_investigators (
    investigator_id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES research_projects(project_id),
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) -- 'CHIEF', 'CO'
);

-- Research Guidance (Item 17)
CREATE TABLE research_guidance (
    guidance_id SERIAL PRIMARY KEY,
    form_id INTEGER REFERENCES assessment_forms(form_id),
    student_name VARCHAR(255),
    enrollment_no VARCHAR(100),
    thesis_title TEXT,
    level VARCHAR(50), -- PhD, MTech, etc.
    status VARCHAR(50), -- ongoing, completed, submitted
    self_api_score DECIMAL(5,2),
    hod_api_score DECIMAL(5,2)
);

-- Guidance Supervisors
CREATE TABLE guidance_supervisors (
    supervisor_id SERIAL PRIMARY KEY,
    guidance_id INTEGER REFERENCES research_guidance(guidance_id),
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) -- 'MAIN', 'JOINT'
);

-- Extra Curricular Activities (Item 13)
CREATE TABLE activities (
    activity_id SERIAL PRIMARY KEY,
    form_id INTEGER REFERENCES assessment_forms(form_id),
    category VARCHAR(50), -- student_activities, departmental, institutional
    description TEXT,
    role VARCHAR(100),
    self_api_score DECIMAL(5,2),
    hod_api_score DECIMAL(5,2),
    hod_remarks TEXT
);

-- Professional Memberships (Item 18)
CREATE TABLE professional_memberships (
    membership_id SERIAL PRIMARY KEY,
    form_id INTEGER REFERENCES assessment_forms(form_id),
    body_name VARCHAR(255),
    membership_id_number VARCHAR(100),
    membership_type VARCHAR(50), -- member or chairman
    self_api_score DECIMAL(5,2),
    hod_api_score DECIMAL(5,2)
);

-- Patents and Products (Item 19)
CREATE TABLE patents_and_products (
    patent_id SERIAL PRIMARY KEY,
    form_id INTEGER REFERENCES assessment_forms(form_id),
    title TEXT NOT NULL,
    level VARCHAR(50) NOT NULL, -- 'NATIONAL', 'INTERNATIONAL'
    details TEXT
);

-- Reviews and Comments
CREATE TABLE form_reviews (
    review_id SERIAL PRIMARY KEY,
    form_id INTEGER REFERENCES assessment_forms(form_id),
    reviewer_id INTEGER REFERENCES users(user_id),
    reviewer_role VARCHAR(50), -- hod, dean, vc
    overall_remarks TEXT,
    verified_api_score DECIMAL(10,2),
    reviewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Supporting Documents
CREATE TABLE documents (
    document_id SERIAL PRIMARY KEY,
    form_id INTEGER REFERENCES assessment_forms(form_id),
    document_type VARCHAR(100), -- certificate, publication, etc.
    file_name VARCHAR(255),
    file_path VARCHAR(500),
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- API Score Summary (for caching calculated scores)
CREATE TABLE api_score_summary (
    summary_id SERIAL PRIMARY KEY,
    form_id INTEGER REFERENCES assessment_forms(form_id),
    category VARCHAR(100), -- e.g., 'training', 'teaching', 'research'
    self_assessed_score DECIMAL(10,2),
    hod_verified_score DECIMAL(10,2),
    max_allowed_score DECIMAL(10,2)
);

-- Indexes for performance
CREATE INDEX idx_forms_faculty ON assessment_forms(faculty_id);
CREATE INDEX idx_forms_status ON assessment_forms(status);
CREATE INDEX idx_forms_year ON assessment_forms(academic_year);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
-- ========================================
-- ADDITIONAL INDEXES NEEDED
-- ========================================

-- Foreign Key Indexes (CRITICAL for JOIN performance)
-- PostgreSQL doesn't auto-index foreign keys, so these are essential

-- Faculty Profiles
CREATE INDEX idx_faculty_profiles_user ON faculty_profiles(user_id);

-- Courses Taught
CREATE INDEX idx_courses_form ON courses_taught(form_id);
CREATE INDEX idx_courses_semester ON courses_taught(semester);

-- UG Projects
CREATE INDEX idx_ug_projects_form ON ug_projects_guidance(form_id);

-- Examination Duties
CREATE INDEX idx_exam_duties_form ON examination_duties(form_id);
CREATE INDEX idx_exam_duties_type ON examination_duties(activity_type);

-- Training Programs
CREATE INDEX idx_training_form ON training_programs(form_id);
CREATE INDEX idx_training_dates ON training_programs(start_date, end_date);

-- Research Papers
CREATE INDEX idx_papers_form ON research_papers(form_id);
CREATE INDEX idx_papers_type ON research_papers(publication_type);

-- Paper Authors (for finding all papers by an author)
CREATE INDEX idx_paper_authors_paper ON paper_authors(paper_id);
CREATE INDEX idx_paper_authors_name ON paper_authors(name);

-- Books and Chapters
CREATE INDEX idx_books_form ON books_chapters(form_id);
CREATE INDEX idx_books_type ON books_chapters(type);

-- Book Authors
CREATE INDEX idx_book_authors_book ON book_authors(book_id);
CREATE INDEX idx_book_authors_name ON book_authors(name);

-- Research Projects
CREATE INDEX idx_projects_form ON research_projects(form_id);
CREATE INDEX idx_projects_status ON research_projects(status);

-- Project Investigators
CREATE INDEX idx_investigators_project ON project_investigators(project_id);

-- Research Guidance
CREATE INDEX idx_guidance_form ON research_guidance(form_id);
CREATE INDEX idx_guidance_status ON research_guidance(status);
CREATE INDEX idx_guidance_level ON research_guidance(level);

-- Guidance Supervisors
CREATE INDEX idx_supervisors_guidance ON guidance_supervisors(guidance_id);

-- Activities
CREATE INDEX idx_activities_form ON activities(form_id);
CREATE INDEX idx_activities_category ON activities(category);

-- Professional Memberships
CREATE INDEX idx_memberships_form ON professional_memberships(form_id);

-- Patents and Products
CREATE INDEX idx_patents_form ON patents_and_products(form_id);
CREATE INDEX idx_patents_level ON patents_and_products(level);

-- Form Reviews
CREATE INDEX idx_reviews_form ON form_reviews(form_id);
CREATE INDEX idx_reviews_reviewer ON form_reviews(reviewer_id);
CREATE INDEX idx_reviews_role ON form_reviews(reviewer_role);

-- Documents
CREATE INDEX idx_documents_form ON documents(form_id);
CREATE INDEX idx_documents_type ON documents(document_type);

-- API Score Summary
CREATE INDEX idx_score_summary_form ON api_score_summary(form_id);
CREATE INDEX idx_score_summary_category ON api_score_summary(category);

-- ========================================
-- COMPOSITE INDEXES (for complex queries)
-- ========================================

-- Find forms by faculty and status (common in dashboards)
CREATE INDEX idx_forms_faculty_status ON assessment_forms(faculty_id, status);

-- Find forms by year and status (for reports)
CREATE INDEX idx_forms_year_status ON assessment_forms(academic_year, status);

-- Find users by department and role (for HoD to see faculty in their dept)
CREATE INDEX idx_users_dept_role ON users(department, role);

-- Find papers by form and type (for calculating API scores)
CREATE INDEX idx_papers_form_type ON research_papers(form_id, publication_type);

-- ========================================
-- OPTIONAL: Full-Text Search Indexes
-- ========================================
-- If you want to search through descriptions/titles

-- Search activities by description
CREATE INDEX idx_activities_description_fts ON activities 
USING gin(to_tsvector('english', description));

-- Search papers by title
CREATE INDEX idx_papers_title_fts ON research_papers 
USING gin(to_tsvector('english', title));

-- Search courses by title
CREATE INDEX idx_courses_title_fts ON courses_taught 
USING gin(to_tsvector('english', course_title));

-- ========================================
-- PERFORMANCE TIP
-- ========================================
-- After creating all indexes, run this to update PostgreSQL's statistics:
ANALYZE;
