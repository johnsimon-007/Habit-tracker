function Header(props) {
    return (
        <header className="bg-gray-800 text-white p-4 rounded-lg">
            <h1 className="text-2xl font-bold">hello {props.name}!</h1>
            <p>i'll help you with tracking your habits!</p>
        </header>
    )
}

export default Header