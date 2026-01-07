import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { createUser, getUsers } from './users_tool.js';

const API_BASE_URL = 'http://localhost:3001';

async function main() {
    try {
        const server = new McpServer({
            name: 'rest-api-tools'
            , version: '1.0.0'
            , description: 'Rest API Tools'
        });

        //registrar ferramentas
        server.tool(
            "getUsers",
            {}, //sem parametros
            async () => {
                const users = await getUsers(API_BASE_URL);
                return {
                    content: [
                        {
                            type: "text",
                            text: JSON.stringify(users, null, 2)
                        }
                    ]
                };
            });
        //ferramenta de criar usuario    
        server.tool(
            "createUser",
            {
                name: z.string(),
                email: z.string(),
                password: z.string()
            },
            async ({ name, email, password }) => {
                const user = { name, email, password };
                const createdUser = await createUser(API_BASE_URL, user);
                return {
                    content: [
                        {
                            type: "text",
                            text: `Usuário criado com sucesso: ${JSON.stringify(createdUser)}`
                        }
                    ]
                };
            })

        //configurar transporte
        const transport = new StdioServerTransport();
        await server.connect(transport);
    } catch (error) {
        console.error('Erro ao iniciar o servidor', error);
        process.exit(1);
    }
}

main().catch((error) => {
    console.error('Erro fatal em main', error);
    process.exit(1);
});