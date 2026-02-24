class LoginPage {

    navigateToUrl() {

        cy.visit('https://www.saucedemo.com/')
    }
    loginDetails(login) {

        cy.get('[data-test="username"]').type(login.Username)
        cy.get('[data-test="password"]').type(login.Password)
        cy.get('[data-test="login-button"]').click()
    }

}
export default LoginPage