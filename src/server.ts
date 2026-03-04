import http from 'http';

const server = http.createServer(
    (request: http.IncomingMessage, response: http.ServerResponse) => {
        const { url } = request
        
        console.log(`A client is visiting ${url}...`);
        console.log(request.method);

        if(url === '/') {
            response.writeHead(200, { 'content-type': 'text/html'});
            response.end('<h1>Home</h1>');
            return
        }

        if(url === '/about') {
            response.writeHead(200, { 'content-type': 'text/html'});
            response.end('<h1>About</h1>');
            return
        }

        if(url === '/my-account') {
            response.writeHead(403, { 'content-type': 'text/plain'});
            response.end('You have no acess to this page');
            return
        }

        if(url === '/test-another-page') {
            response.writeHead(418, { 'content-type': 'text/plain'});
            response.end('You are a teapot');
            return
        }

        // FallBack 404:

        response.writeHead(404, { 'content-type': 'text/plain'});
        response.end('Page not found');
    }
)

const PORT = 4000;
server.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});