// script.js

console.log("Portfolio Loaded");

/* SCROLL */

function scrollToSection(sectionId){

    document
    .getElementById(sectionId)
    .scrollIntoView({

        behavior:'smooth'
    });
}

/* SEARCH */

function searchWebsite(){

    const input =
    document
    .getElementById('searchInput')
    .value
    .toLowerCase()
    .trim();

    const result =
    document
    .getElementById('searchResult');

    const sections = [

        {
            id:'about',

            keywords:[
                'rauf',
                'cybersecurity',
                'student',
                'volunteer',
                'zoo',
                'ice skating',
                'wuf13',
                'technology',
                'about',
                'learning'
            ],

            message:'Opening About Me...'
        },

        {
            id:'skills',

            keywords:[
                'python',
                'linux',
                'network',
                'security',
                'cryptography',
                'penetration',
                'testing',
                'skills',
                'web security'
            ],

            message:'Opening Skills & Interests...'
        },

        {
            id:'blog',

            keywords:[
                'https',
                'tls',
                'ssl',
                'openpgp',
                'encryption',
                'vulnerabilities',
                'cyber',
                'blog',
                'thoughts'
            ],

            message:'Opening Latest Thoughts...'
        },

        {
            id:'contact',

            keywords:[
                'linkedin',
                'contact',
                'social',
                'message'
            ],

            message:'Opening Contact...'
        }
    ];

    let found = false;

    sections.forEach(section => {

        section.keywords.forEach(keyword => {

            /* PARTIAL SEARCH */

            if(
                keyword.includes(input)
                &&
                input.length > 0
                &&
                !found
            ){

                result.innerHTML =
                section.message;

                scrollToSection(section.id);

                found = true;
            }
        });
    });

    if(!found){

        result.innerHTML =
        "No matching result found.";
    }
}