class LoginPage2 {

    loginDetails(login) {

        cy.get('[data-test="username"]').type(login.Username2)
        cy.get('[data-test="password"]').type(login.Password2)
        cy.get('[data-test="login-button"]').click()
    }

}
export default LoginPage2