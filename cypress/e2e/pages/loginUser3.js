class LoginPage3 {

    loginDetails(login) {

        cy.get('[data-test="username"]').type(login.Username3)
        cy.get('[data-test="password"]').type(login.Password3)
        cy.get('[data-test="login-button"]').click()
    }

}
export default LoginPage3