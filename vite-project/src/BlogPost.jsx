function BlogPost(posts){
    return(
        <div>
            <p>
                Author:{posts.author}
            </p>
            <p>
                Title:{posts.title}
            </p>
            <p>
                Description:{posts.description}
            </p>
        </div>
    )
}
export default BlogPost;