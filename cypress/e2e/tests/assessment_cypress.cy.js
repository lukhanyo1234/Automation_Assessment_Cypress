
import LoginPage from '../pages/loginUser.js';
import LoginPage2 from '../pages/loginUser2.js';
import LoginPage3 from '../pages/loginUser3.js';
import LoginPage4 from '../pages/loginUser4.js';
import LoginPage5 from '../pages/loginUser5.js';

const login = new LoginPage();
const login2 = new LoginPage2();
const login3 = new LoginPage3();
const login4 = new LoginPage4();
const login5 = new LoginPage5();

describe('Assessment_Cypress', () => {

  it('Login | Valid Login Test', () => {

    cy.fixture('inputData').then(testdata => {

      testdata.forEach(data => {

        login.navigateToUrl()
        login.loginDetails(data)

        // Confirm that you are directed to the Products screen

        //confirm the page loggo //

        cy.get('.app_logo').should('have.text', 'Swag Labs')

        //confirm the page Title//

        cy.get('[data-test="title"]').should('have.text', 'Products')

      });
    });
  })

  it('Login | Invalid Login | Locked Out User Test', () => {

    cy.fixture('inputData').then(testdata => {

      testdata.forEach(data => {

        login.navigateToUrl()
        login2.loginDetails(data)

        //  Confirm that you remain on the Login screen and are shown the following error:
        //  Epic sadface: Sorry, this user has been locked out.

        cy.get('[data-test="error"]').should('have.text', 'Epic sadface: Sorry, this user has been locked out.')

      });
    });
  })

  it('Login | Invalid Login | User Not In Service Test', () => {

    cy.fixture('inputData').then(testdata => {

      testdata.forEach(data => {

        login.navigateToUrl()
        login3.loginDetails(data)

        //  Confirm that you remain on the Login screen and are shown the following error:
        // Epic sadface: Username and password do not match any user in this service

        cy.get('[data-test="error"]').should('be.visible')
        cy.get('[data-test="error"]').should('have.text', 'Epic sadface: Username and password do not match any user in this service')
        // cy.get('[data-test="error"]').screenshot()

      });
    });
  })

  it('Login | Invalid Login | Blank Username Test', () => {

    cy.fixture('inputData').then(testdata => {

      testdata.forEach(data => {

        login.navigateToUrl()
        cy.reload()
        login4.loginDetails(data)

        cy.get('[data-test="error"]').should('be.visible')

        //  Confirm that you remain on the Login screen and are shown the following error:
        //  Epic sadface: Username is required

        //cy.get('[data-test="error"]').screenshot()

        cy.get('[data-test="error"]').should('have.text', 'Epic sadface: Username is required')

      });
    });
  })


  it('Login | Invalid Login | Blank Password Test', () => {


    cy.fixture('inputData').then(testdata => {

      testdata.forEach(data => {

        login.navigateToUrl()
        login5.loginDetails(data)

        //  Confirm that you remain on the Login screen and are shown the following error:
        //  Epic sadface: Password is required

        cy.get('[data-test="error"]').should('be.visible')

        cy.get('[data-test="error"]').should('have.text', 'Epic sadface: Password is required')
        // cy.get('[data-test="error"]').screenshot()


      });
    });
  })

})