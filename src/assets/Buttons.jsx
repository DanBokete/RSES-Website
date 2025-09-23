function Header_Button(link, text) {
    return (
        <a href={link} 
        className="mx-2 bg-[tomato] text-white px-4 py-2 rounded-md hover:opacity-90 transition"
        >
            {text}
        </a>
    );
}