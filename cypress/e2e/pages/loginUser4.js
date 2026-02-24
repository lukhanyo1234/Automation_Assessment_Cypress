class LoginPage4 {

    loginDetails(login) {

        cy.get('[data-test="password"]').type(login.Password4)
        cy.get('[data-test="login-button"]').click()
    }

}
export default LoginPage4