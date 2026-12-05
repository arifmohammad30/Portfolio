import { render, screen, fireEvent } from '@testing-library/react';
import Navbar from '../global/components/Navbar';
import HeroHeader from '../features/hero/components/HeroHeader';
import AboutConstellation from '../features/about/components/AboutConstellation';
import ProjectsSection from '../features/resume/components/ProjectsSection';
import SkillsSection from '../features/resume/components/SkillsSection';
import MilestonesSection from '../features/milestones/components/MilestonesSection';
import ErrorBoundary from '../global/components/ErrorBoundary';
import { resumeData } from '../features/resume/data/resumeData';

describe('Navbar', () => {
  it('toggles mobile navigation menu and closes on Escape', () => {
    render(<Navbar />);

    const burger = screen.getByRole('button', { name: /toggle navigation menu/i });
    expect(burger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(burger);
    expect(burger).toHaveAttribute('aria-expanded', 'true');

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(burger).toHaveAttribute('aria-expanded', 'false');
  });

  it('marks external social links with noopener noreferrer', () => {
    render(<Navbar />);
    const externalLinks = screen
      .getAllByRole('link')
      .filter((link) => link.getAttribute('target') === '_blank');

    expect(externalLinks.length).toBeGreaterThan(0);
    externalLinks.forEach((link) => {
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });
});

describe('HeroHeader', () => {
  it('renders exactly one main heading and corrected Portrait Artist copy', () => {
    render(<HeroHeader />);

    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(screen.getByText(/Portrait Artist/)).toBeInTheDocument();
  });
});

describe('AboutConstellation', () => {
  it('supports keyboard activation on 3D discipline cards and mobile tab switching', () => {
    const onClickNode = vi.fn();
    render(<AboutConstellation onClickNode={onClickNode} />);

    const aiCard = screen.getByRole('button', { name: /focus artificial intelligence/i });
    fireEvent.keyDown(aiCard, { key: 'Enter' });
    expect(onClickNode).toHaveBeenCalledWith('ai');

    const quantumTab = screen.getByRole('tab', { name: /quantum/i });
    fireEvent.click(quantumTab);
    expect(quantumTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveAttribute('aria-labelledby', 'tab-quantum');
  });
});

describe('ProjectsSection', () => {
  it('collapses to 4 projects on mobile and expands when toggled', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = (query) => ({
      matches: query === '(max-width: 768px)',
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false
    });

    try {
      render(<ProjectsSection />);
      expect(screen.getAllByRole('article')).toHaveLength(4);

      const toggleBtn = screen.getByRole('button', {
        name: new RegExp(`view all projects \\(${resumeData.projects.length}\\)`, 'i')
      });
      fireEvent.click(toggleBtn);
      expect(screen.getAllByRole('article')).toHaveLength(resumeData.projects.length);
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });
});

describe('ErrorBoundary', () => {
  it('catches rendering errors and renders fallback UI', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const BrokenComponent = () => {
      throw new Error('Boom');
    };

    render(
      <ErrorBoundary>
        <BrokenComponent />
      </ErrorBoundary>
    );

    expect(screen.getByRole('alert')).toHaveTextContent(/something went wrong/i);
    consoleSpy.mockRestore();
  });
});

describe('MilestonesSection', () => {
  it('switches milestones, selects thumbnails, and opens/closes the lightbox', () => {
    render(<MilestonesSection />);

    const aqvhTab = screen.getByRole('tab', { name: /aqvh national win/i });
    fireEvent.click(aqvhTab);
    expect(aqvhTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('heading', { level: 3, name: /aqvh national winners/i })).toBeInTheDocument();

    const thumb2 = screen.getByRole('button', { name: /show photo 2:/i });
    fireEvent.click(thumb2);
    expect(thumb2).toHaveAttribute('aria-pressed', 'true');

    const expandBtn = screen.getByRole('button', { name: /view all 5 photos/i });
    fireEvent.click(expandBtn);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('toggles mobile event highlights and resets when switching milestones', () => {
    render(<MilestonesSection />);

    const toggleBtn = screen.getByRole('button', { name: /read event highlights/i });
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(toggleBtn);
    expect(screen.getByRole('button', { name: /hide details/i })).toHaveAttribute(
      'aria-expanded',
      'true'
    );

    fireEvent.click(screen.getByRole('tab', { name: /hacksrm 7\.0/i }));
    expect(screen.getByRole('button', { name: /read event highlights/i })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  });
});

describe('SkillsSection', () => {
  it('renders horizontal skill track with scroll controls', () => {
    render(<SkillsSection />);

    expect(
      screen.getByRole('region', { name: /technical skills horizontal list/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /scroll skills left/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /scroll skills right/i })).toBeInTheDocument();
    resumeData.skillGroups.forEach((group) => {
      expect(screen.getByRole('heading', { level: 3, name: group.category })).toBeInTheDocument();
    });
  });
});
