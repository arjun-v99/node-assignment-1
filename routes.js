const reqHandler = (req, res) => {
  const url = req.url;
  const method = req.method;

  if (url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>Assignment Form</title></head>");
    res.write("<body>");
    res.write("<form action='/create-user' method='POST'>");
    res.write(
      `<div>Enter User's name</div>
      <div>
      <input type='text' name='username'>
      </div>
      <button type='submit'>Submit</button>`
    );
    res.write("</form>");
    res.write("</body></html>");
    return res.end();
  }

  if (url === "/list-users") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>Assignment Form</title></head>");
    res.write("<body>");
    res.write(`<ul>
            <li>John Doe</li>
            <li>Jane Doe</li>
            <li>Peter Griffin</li>
            </ul>`);
    res.write("</body></html>");
    return res.end();
  }

  if (url === "/create-user" && method === "POST") {
    const body = [];
    req.on("data", (chunk) => {
      body.push(chunk);
    });

    req.on("end", () => {
      const parsedBody = Buffer.concat(body).toString();
      const message = parsedBody.split("=")[1];
      console.log(message);
      res.statusCode = 302;
      res.setHeader("Location", "/list-users");
      return res.end();
    });
  }
};

exports.reqHandler = reqHandler;
