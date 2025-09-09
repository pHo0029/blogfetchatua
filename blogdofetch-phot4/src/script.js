const loading = document.querySelector("#loading")
const containerPosts = document.querySelector("#container-posts")
const url = "https://jsonplaceholder.typicode.com/posts"

async function pegarPosts() {
    const response = await fetch(url)
    console.log(response)

    const data = await response.json()
    console.log(data)

    loading.classList.add("esconder")

    // loading.classList.add("esconder")
    
    data.map((i)=>{
        const titulo = document.createElement("h2")
        const text = document.createElement("p")
        const link = document.createElement("a")
        const div = document.createElement("div")

        titulo.innerText = i.title
        text.innerText = i.body
        link.innerText = "Ler post"
        link.setAttribute("href", `/post.html?id=${i.id}`)

        div.appendChild(titulo)
        div.appendChild(text)
        div.appendChild(link)

        containerPosts.appendChild(div)
        
    })
}
  

pegarPosts()

// Criando a variável que armazena o nosso id pelo URLSearchParams
const urlSearchParams = new URLSearchParams(window.location.search)

const postId = urlSearchParams.get("id")

// agora postId contem o id do nosso post

if(!postId){
    pegarPosts()
}else{
    pegarUmPost(id)
}

const postContainer = document.getElementById("post-container");
const containerComentarios = document.getElementById ("comments-container")

async function pegarUmPost(id) {
    const [conteudoPost, comentarioPost] = await Promise.all([
        fetch(`${url}/${id}`),
        fetch(`${url}/${id}/comments`)
    ])
   const dataPost = await conteudoPost.json();
   console.log(dataPost)

    // preenchendo o conteúdo do container-post que está lá no post.html
    //título.post

   const titulo = document.createElement("h1")
   titulo.innerText = dataPost.title
   postContainer.appendChild(titulo)
//texto do post
   const texto = document.createElement("p")
   texto.innerText = dataPost.body
   postContainer.appendChild(texto)

   const dataComments = await comentarioPost.json()
   console.log(dataComments)
   // O retorno vai ser um array, logo, é preciso percorrê-lo para conseguir acessar os objetos individualmente e obter dados dde suas propriedades, faremos isso com o método de array map:
   dataComments.map((comment)=>{
    //Criando o autor
    const autor = document.createElement("h3")
    autor.innerText = comment.email
    //precisamos ir no arquivo post.html, e verificar o id da div reservada para conter os comentários.
    containerComentarios.appendChild(autor)

    //criando conteúdo do comentário
    const textComment = document.createElement("p")
    textComment.innerText = comment.body
    containerComentarios.appendChild(textComment)
    //That's all, folks!
   })
}