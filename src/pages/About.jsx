export default function About(){
    return(
        <section>
            <h2>About</h2>
            <p className="info">There are four tables to familiarize yourself with in this application.</p>
            <p className="info">The General Pets page has information on the following: 
                <ul>
                    <li>General Pet ID</li>
                    <li>Species</li>
                    <li>Price</li>
                    <li>In Use</li>
                </ul>                
            </p>
            <p className="info">The Specific Pets page has information on the following: 
                <ul>
                    <li>Specific Pet ID</li>
                    <li>General Pet ID</li>
                    <li>Name</li>
                    <li>Sex</li>
                    <li>Description</li>
                    <li>In Use</li>
                </ul>                
            </p>
            <p className="info">The Customers page has information on the following: 
                <ul>
                    <li>Customer ID</li>
                    <li>First Name</li>
                    <li>Last Name</li>
                    <li>Email</li>
                    <li>Role</li>
                    <li>Member Since</li>
                    <li>In Use</li>
                </ul>                
            </p>
            <p className="info">The Bookmarks page has information on the following: 
                <ul>
                    <li>Bookmark ID</li>
                    <li>Specific Pet ID</li>
                    <li>Customer ID</li>
                    <li>Bookmarked Since</li>
                    <li>In Use</li>
                </ul>                
            </p>
        </section>
    )
}