import React from 'react';
import Layout from '../components/Layout';
import styled from 'styled-components';
import TypewriterHeading from "@/components/TypewriterHeading";

const CVContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 5rem 2rem;
  
  @media (max-width: 768px) {
    padding: 3rem 1rem;
  }
`;

const PageTitle = styled.h1`
  font-size: 3rem;
  margin-bottom: 1rem;
  position: relative;
  display: inline-block;
  
  &:after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -10px;
    width: 60%;
    height: 4px;
    background-color: var(--accent);
  }
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.25rem;
  color: var(--text-secondary);
  margin-bottom: 3rem;
  max-width: 800px;
`;

const DownloadButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 3rem;
  padding: 0.75rem 2rem;
  background-color: transparent;
  border: 3px solid var(--accent);
  color: var(--accent);
  font-weight: 600;
  transition: all 0.3s ease;
  cursor: pointer;
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 0.05em;

  &:hover {
    background-color: var(--accent);
    color: white;
  }
`;

const CVSection = styled.section`
  margin-bottom: 4rem;
  border-bottom: 1px solid var(--border);
  padding-bottom: 3rem;
  
  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
    margin-bottom: 0;
  }
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 2rem;
  color: var(--text);
  
  @media (max-width: 768px) {
    font-size: 1.75rem;
  }
`;

const CVEntry = styled.div`
  margin-bottom: 2.5rem;
  padding-left: 1.5rem;
  position: relative;
  
  &:last-child {
    margin-bottom: 0;
  }
  
  &:before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.75rem;
    width: 0.5rem;
    height: 0.5rem;
    background-color: var(--accent);
    border-radius: 50%;
  }
`;

const EntryHeader = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 0.25rem;
  }
`;

const EntryTitle = styled.h3`
  font-size: 1.5rem;
  color: var(--text);
  margin: 0;
  line-height: 1.5;
  
  @media (max-width: 768px) {
    font-size: 1.25rem;
  }
`;

const EntryDate = styled.span`
  color: var(--accent);
  font-weight: 600;
  white-space: nowrap;
`;

const EntrySubtitle = styled.div`
  font-size: 1.1rem;
  color: var(--text-secondary);
  margin-bottom: 1rem;
  font-style: italic;
`;

const EntryDescription = styled.div`
  color: var(--text-secondary);
  
  ul {
    margin-top: 0.5rem;
    margin-left: 1.5rem;
    
    li {
      margin-bottom: 0.5rem;
    }
  }
`;

const SkillsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 2rem;
`;

const SkillCategory = styled.div`
  h3 {
    font-size: 1.25rem;
    margin-bottom: 1rem;
    color: var(--text);
    position: relative;
    padding-bottom: 0.5rem;
    
    &:after {
      content: '';
      position: absolute;
      left: 0;
      bottom: 0;
      width: 40px;
      height: 2px;
      background-color: var(--accent);
    }
  }
`;

const SkillList = styled.ul`
  list-style: none;
  margin-left: 0.5rem;
  
  li {
    margin-bottom: 0.5rem;
    display: flex;
    align-items: center;
    color: var(--text-secondary);
    line-height: 1.5;
    
    &:before {
      content: '•';
      color: var(--accent);
      margin-right: 0.5rem;
      font-size: 1.2rem;
      line-height: 1;
      display: inline-block;
      transform: translateY(-1px);
    }
  }
`;

const LanguageSkill = styled.div`
  margin-bottom: 1.5rem;
  
  h4 {
    color: var(--text);
    margin-bottom: 0.5rem;
    font-size: 1rem;
    font-weight: 600;
  }
`;

const ProgressBar = styled.div`
  height: 0.5rem;
  background-color: var(--border);
  border-radius: 0.25rem;
  overflow: hidden;
  
  div {
    height: 100%;
    background-color: var(--accent);
  }
`;

const CVPage = () => {
  return (
      <Layout
          title="CV | Ellis Crabtree"
          description="Curriculum Vitae and professional experience of Ellis Crabtree"
      >
        <CVContainer>
          <TypewriterHeading text="Curriculum Vitae" />
          {/*<Subtitle>*/}
          {/*  A detailed overview of my academic and professional experience, skills, and achievements.*/}
          {/*</Subtitle>*/}

          <DownloadButton href="/Ellis_Crabtree_CV.pdf" download target="_blank" rel="noopener noreferrer">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Download PDF Version
          </DownloadButton>

          <CVSection>
            <SectionTitle>Education</SectionTitle>
            <CVEntry>
              <EntryHeader>
                <EntryTitle>Ph.D. in Chemical and Biomolecular Engineering</EntryTitle>
                <EntryDate>Aug 2019 - Jul 2025</EntryDate>
              </EntryHeader>
              <EntrySubtitle>Johns Hopkins University, Baltimore, MD</EntrySubtitle>
              <EntryDescription>
                <p>Thesis: Generative Model Assisted Sampling of Multiscale Dynamical Systems</p>
                <p>Thesis research resulted in four publications, see Google scholar page or publications section.</p>
              </EntryDescription>
            </CVEntry>
            <CVEntry>
              <EntryHeader>
                <EntryTitle>M.S. in Applied Mathematics and Statistics</EntryTitle>
                <EntryDate>Jan 2023 - Jan 2025</EntryDate>
              </EntryHeader>
              <EntrySubtitle>Johns Hopkins University, Baltimore, MD</EntrySubtitle>
              <EntryDescription>
                <p>Focus: Machine learning and probability theory</p>
              </EntryDescription>
            </CVEntry>
            <CVEntry>
              <EntryHeader>
                <EntryTitle>B.S. in Chemical and Biomolecular Engineering</EntryTitle>
                <EntryDate>Aug 2014 - May 2019</EntryDate>
              </EntryHeader>
              <EntrySubtitle>The University of Alabama, Tuscaloosa, AL</EntrySubtitle>
              <EntryDescription>
                <p>Minor: Mathematics</p>
              </EntryDescription>
            </CVEntry>
          </CVSection>

          <CVSection>
            <SectionTitle>Experience</SectionTitle>
            <CVEntry>
              <EntryHeader>
                <EntryTitle>Data Scientist</EntryTitle>
                <EntryDate>July 2025 – Present</EntryDate>
              </EntryHeader>
              <EntrySubtitle>Johns Hopkins All Children's Hospital, St. Petersburg, FL</EntrySubtitle>
              <EntryDescription>
                <ul>
                  <li>Working on machine learning applications in anesthesia and predictive analytics to improve patient outcomes.</li>
                  <li>Contributed (so far) to six currently pending publications and presentations. Check back here or at my Google Scholar page once they are accepted!</li>
                </ul>
              </EntryDescription>
            </CVEntry>

            <CVEntry>
              <EntryHeader>
                <EntryTitle>NASA Postdoctoral Program Fellow</EntryTitle>
                <EntryDate>July 2024 – July 2025</EntryDate>
              </EntryHeader>
              <EntrySubtitle>Marshall Space Flight Center, Huntsville, AL</EntrySubtitle>
              <EntryDescription>
                <ul>
                  <li>Supported the biological and physical sciences division as well as the materials and processes division, primarily focusing on computational modeling and data science methods. </li>
                  <li>Developed machine learning models to predict properties of specific materials and generate alloy compositions consistent with prescribed microscopic properties and developed code to simulate aluminum alloys undergoing welding and validated the produced data experimentally.</li>
                </ul>
              </EntryDescription>
            </CVEntry>
          </CVSection>

          <CVSection>
            <SectionTitle>Publications, Presentations, and Projects</SectionTitle>
            <CVEntry>
              <EntryHeader>
                <EntryTitle>In the interest of devoting space to other skills/honors, my publications have their own devoted page.</EntryTitle>
                <EntryDate>For full list of publications and projects, please click their respective tab.</EntryDate>
              </EntryHeader>
              <EntryDescription>
                <p> </p>
              </EntryDescription>
            </CVEntry>

          <CVSection>
            <SectionTitle>Skills</SectionTitle>
            <SkillsContainer>
              <SkillCategory>
                <h3>Programming Languages</h3>
                <SkillList>
                  <li>Python</li>
                  <li>Fortran</li>
                  <li>Go</li>
                  <li>C++</li>
                  <li>Javascript</li>
                </SkillList>
              </SkillCategory>

              <SkillCategory>
                <h3>Technologies</h3>
                <SkillList>
                  <li>PyTorch, Jax, CUDA</li>
                  <li>Docker & Kubernetes</li>
                  <li>AWS</li>
                  <li>React, NestJS, Gin</li>
                </SkillList>
              </SkillCategory>

              <SkillCategory>
                <h3>Concepts & Methods</h3>
                <SkillList>
                  <li>Generative Models</li>
                  <li>Dimensionality Reduction</li>
                  <li>Machine Learning Model Deployment</li>
                  <li>Parallel Computing</li>
                  <li>Molecular Simulation</li>
                  <li>Chemical Engineering</li>
                </SkillList>
              </SkillCategory>
            </SkillsContainer>
          </CVSection>

          <CVSection>
            <SectionTitle>Languages</SectionTitle>
            <LanguageSkill>
              <h4>English</h4>
              <ProgressBar><div style={{ width: '100%' }}></div></ProgressBar>
            </LanguageSkill>
            <LanguageSkill>
              <h4>Portuguese</h4>
              <ProgressBar><div style={{ width: '85%' }}></div></ProgressBar>
            </LanguageSkill>
          </CVSection>

          <CVSection>
            <SectionTitle>Awards</SectionTitle>
            <CVEntry>
              <EntryHeader>
                <EntryTitle>NASA Postdoctoral Fellowship</EntryTitle>
              </EntryHeader>
            </CVEntry>
            <CVEntry>
              <EntryHeader>
                <EntryTitle>US DOE SCGSR Fellowship</EntryTitle>
              </EntryHeader>
            </CVEntry>
            <CVEntry>
              <EntryHeader>
                <EntryTitle>Johns Hopkins Chemical Engineering Department TA Award</EntryTitle>
              </EntryHeader>
            </CVEntry>
            <CVEntry>
              <EntryHeader>
                <EntryTitle>Johns Hopkins Chemical and Biomolecular Engineering TA Award</EntryTitle>
              </EntryHeader>
            </CVEntry>
          </CVSection>

          <CVSection>
            <SectionTitle>References</SectionTitle>
            <p style={{ color: 'var(--text-secondary)' }}>Available upon request.</p>
          </CVSection>
        </CVContainer>
      </Layout>
  );
};
export default CVPage;
