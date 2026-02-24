class LoginPage5 {

    loginDetails(login) {

        cy.get('[data-test="username"]').type(login.Username5)
        cy.get('[data-test="login-button"]').click()
    }

}
export default LoginPage5