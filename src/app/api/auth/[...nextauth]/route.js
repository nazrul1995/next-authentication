import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

const userList = [
    {
        name: "hablu", password: "1234",
        name: "dablu", password: "1234",
        name: "gablu", password: "1234",
    }
]

export const authOptions = {
    // Configure one or more authentication providers
    providers: [
        CredentialsProvider({
            // sign in with name button
            name: 'Credentials',
            
            // form inputs

            credentials: {
                username: { label: "Username", type: "text", placeholder: "jsmith" },
                password: { label: "Password", type: "password" },
                secretCode : {
                    label: "Secret Code",
                    type: "number",
                    placeholder: "enter code"
                }
            },
            async authorize(credentials, req) {
                // my own logic
                const {username , password, secretCode} = credentials;
                const user = userList.find((u)=>u.name == username);
                if(!user) return null;
                // match password
                const isPasswordOk = user.password == password;
                if(isPasswordOk){
                    return user;
                }
                return null
            },
        })

        // ...add more providers here
    ],
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }