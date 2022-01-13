describe('design-system: ZButton component', () => {
  beforeEach(() => cy.visit('/iframe.html?id=zbutton--primary'));
    
    it('should render the component', () => {
      cy.get('h1').should('contain', 'Welcome to ZButton!');
    });
});
