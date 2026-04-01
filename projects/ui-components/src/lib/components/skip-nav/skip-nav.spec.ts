import axe from 'axe-core';


it('should have no accessibility violations', async () => {
  const results = await axe.run(document.body);
  expect(results.violations.length).toBe(0);
});
