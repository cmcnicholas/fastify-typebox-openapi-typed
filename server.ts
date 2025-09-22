import fastify from "fastify";
import {
  Type,
  type TypeBoxTypeProvider,
  //type Static,
} from "@fastify/type-provider-typebox";
import FastifySwagger from '@fastify/swagger';

// Create models
const RequestModelSchema = Type.Object({
  a: Type.Optional(Type.Number()),
  b: Type.Optional(Type.String()),
  c: Type.Optional(Type.Boolean()),
}, { $id: 'RequestModel' });

//type RequestModel = Static<typeof RequestModelSchema>;

const ResponseModelSchema = Type.Object({
  message: Type.String(),
}, { $id: 'ResponseModel' });

//type ResponseModel = Static<typeof ResponseModelSchema>;

async function setup() {
  // Create Fastify instance
  const server = fastify({
    logger: true,
  }).withTypeProvider<TypeBoxTypeProvider>();

  // Register schema
  server.addSchema(RequestModelSchema);
  server.addSchema(ResponseModelSchema);

  await server.register(FastifySwagger, {
    mode: 'dynamic',
    openapi: { openapi: '3.0.0' },
  });

  // Expose openapi
  server.get('/openapi.json', (_, reply) => reply.status(200).send(server.swagger()));

  // Routes
  server.get("/", async (_, reply) => reply.send({ message: "It's running" }));

  server.get(
    "/test",
    {
      schema: {
        querystring: RequestModelSchema,
        response: { 200: ResponseModelSchema },
      },
    },
    async (request, reply) => {
      const { a, b, c } = request.query;
      return reply.send({ message: `Received a=${a}, b=${b}, c=${c}` });
    }
  );

  // Start server
  try {
    const port = 3000;
    const host = "0.0.0.0";

    await server.listen({ port, host });
    console.log(`Server is running on http://localhost:${port}`);
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
}

setup();