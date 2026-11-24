module.exports = {
  ci: {
    collect: {
      staticDistDir: '.',
      url: ['http://localhost/', 'http://localhost/projects/mlai-chat/', 'http://localhost/resume/'],
      numberOfRuns: 3,
      settings: { chromeFlags: '--headless --no-sandbox' }
    },
    assert: {
      assertions: {
        'categories:performance': ['warn', { minScore: 0.85 }],
        'categories:accessibility': ['warn', { minScore: 0.9 }],
        'categories:seo': ['error', { minScore: 0.9 }],
        'categories:best-practices': ['warn', { minScore: 0.9 }]
      }
    },
    upload: { target: 'filesystem', outputDir: './output/lighthouse' }
  }
};
