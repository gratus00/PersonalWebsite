import styles from "../styles/project.module.css";

const Tags = ({ items }) => (
    <ul className={styles.tags} aria-label="Technologies">
        {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
);

const Projects = () => {
    return (
        <div className={styles.project} id="projects-section">
            <h1>Projects</h1>
            <div>
                <h2>Sano</h2>
                <span>Lead Engineer &amp; Co-owner · 2025 to present</span>
                <Tags items={["Swift", "Kotlin", "Flutter", "Flask", "MongoDB", "AWS"]} />
                <p> Sano is a nutrition app on the App Store where you log meals by taking a photo of them and AI does the rest.
                    I co-own it and lead its engineering. It has 34,000+ users, 1.1M+ logged meals, and $32K in lifetime revenue.
                    <br /><br />
                    Most of my recent work has been making it efficient. I cut AWS spend by about 80% by migrating 1.2M+ photos
                    from EBS to S3 and right-sizing EC2 instances, and cut AI spend by about 90% by fixing a retry bug that tripled
                    LLM calls and a paywall gap that gave lapsed subscribers free access.
                    Together that took the app from break-even to a 70% profit margin.
                </p>
            </div>

            <div>
                <h2> <a href="https://github.com/apache/datafusion/pull/27644" target="_blank" rel="noreferrer">Apache DataFusion <span className={styles.arrow} aria-hidden="true">↗</span></a></h2>
                <span>Open source contributor · 2026</span>
                <Tags items={["Rust", "Apache Arrow"]} />
                <p> DataFusion is an extensible SQL query engine written in Rust. I merged a breaking change so that SQL queries
                    surface errors like timeouts and auth failures instead of quietly returning empty results.
                    <br /><br />
                    I worked with the head maintainers to preserve lookup errors through SQL planning, the DROP handlers, and the
                    FFI layer, and added regression tests plus a migration guide for the API change.
                </p>
            </div>

            <div>
                <h2> <a href="https://github.com/gratus00/Covstream" target="_blank" rel="noreferrer">Covstream <span className={styles.arrow} aria-hidden="true">↗</span></a></h2>
                <span>2026</span>
                <Tags items={["Rust", "Lean 4", "Rayon"]} />
                <p> Covstream is a Rust library that tracks how signals such as stock returns move together, updating its
                    covariance estimate with every new observation. I proved in Lean 4 that the underlying math returns the
                    expected covariance matrix.
                    <br /><br />
                    It updates eight signals at once in 98 ns on a Ryzen 5 5600, and for larger batches (1,024 observations of
                    256 signals) parallel processing with Rayon cuts runtime from 8.41 ms to 1.82 ms.
                </p>
            </div>

            <div>
                <h2>Scalable Systems (CSC409)</h2>
                <span>Course projects · 2024</span>
                <Tags items={["Java", "Cassandra", "Redis", "Nginx", "AWS"]} />
                <p> Two distributed systems projects from my scalable systems course at U of T:
                </p>
                <ul>
                    <li>A multi-host URL shortener that uses consistent hashing for partitioning and replication, with Redis caching and an Nginx proxy.</li>
                    <li>A serverless r/place clone: Lambda behind API Gateway, DynamoDB for pixel writes, ElastiCache for reads, and S3 for storage.</li>
                </ul>
            </div>

            <div>
                <h2> <a href="https://devpost.com/software/exchange-guardian" target="_blank" rel="noreferrer">Exchange Guardian <span className={styles.arrow} aria-hidden="true">↗</span></a></h2>
                <p> This was a project I designed for UTM&apos;s PyJaC competition using UiPath Studio. 
                    I automated the process that bothered me quite a bit: checking all Canadian banks for USD-CAD exchange 
                    rates to get the best rate as an international student that has to work with USD. 
                    <br /><br />
                    Using UiPath Studio, UiPath web-scraping package, and the UiPath Forms I scraped data from major canadian 
                    banks, used the <a href="https://www.bankofcanada.ca/valet/docs" target="_blank"  rel="noreferrer" style={{textDecoration: "underline"}}>ValetAPI</a> of the Central Bank of Canada, got the best rates for both buying and selling USD. 
                    After making the adequate comparison, I used UiPath Forms to display the appropriate information. And by that 
                    I mean &quot;If you want to buy/sell USD, go to ____(bankname)&quot;.
                    <br /><br />
                    <b>I ended up being one of the winners for the project!</b>
                    </p>
                    <div className={styles.icons}>
                        <img src="/uipath-vector-logo.svg" title="UiPath" alt="UiPath" className={styles.wide}  />
                    </div>
            </div>
            <div>
            <h2> <a href="https://github.com/gratus00/PersonalWebsite" target="_blank" rel="noreferrer">Personal Website <span className={styles.arrow} aria-hidden="true">↗</span></a></h2>
            <p> During the time I had on my winter break, I decided to explore an area I have 
                never explored: Web Development. Every cool computer science person I knew had their own personal website, except for me.
                It seemed to be a pretty low stake project and enabled me to express myself to an extent. 
                So I decided that I should make one of my own.

                <br /><br />

                To create the website I used <b>React</b> and <b>Next.js</b>. I chose Next.js, because it offloads most of the work
                to the server and gives clients a pre-rendered page, which enables for faster load 
                times for anyone that visits the web page. React was chosen because it allows for breaking the website
                down into individual components, work on them and reuse some of them.

                </p>

                <div className={styles.icons}>
                    <img src="/react.png" title="React" alt="React"/>
                    <img src="/nextjs.png" title="Next.js" alt="Next.js"/>
                </div>
            </div>
            
            
            <div>
                <h2><a href="https://github.com/gratus00/Notes-App" target="_blank" rel="noreferrer">Notes App <span className={styles.arrow} aria-hidden="true">↗</span></a></h2>
                <p> I created this app as practice for creating Android applications that had
                    persistent memory through the SharedPreferences interface of Android. 
                    The app is exactly what its name is: you take notes in it. These notes can then
                    be referred to in the future, and can be deleted by the user.

                </p>
                
                <div className={styles.icons}>
                    <img src="/android.png" title="Android" alt="Android"/>
                    <img src="/java.png" title="Java" alt="Java"/>
                </div>
            </div>
            
            
        
            <div>
            <h2><a href="https://github.com/gratus00/Location-Saver" target="_blank" rel="noreferrer">Location Saver <span className={styles.arrow} aria-hidden="true">↗</span></a></h2>
            <p> Most people today have a device in their pocket that can connect 
                to satellites in space that by cooperating can give the person their location <b>anywhere in the world  </b>
                with an <a href="https://www.gps.gov/systems/gps/performance/accuracy/#how-accurate" target="_blank"  rel="noreferrer" style={{textDecoration: "underline"}}>accuracy of a 5 meter radius. </a> 
                That is one of the coolest thing that humans have achieved in history.
                <br /> <br />
                You know what&apos;s cooler? I made an app that uses that same technology to enable a user to save locations
                in that same pocket device.
                <br /> <br />
                To be more descriptive, I created an Android app that utilizes Google Maps API and Android&apos;s GPS libraries,
                to enable users to save a location on their phone by simply pressing and holding a location on a map. 
                <br /> <br />
                If there also happens to be an address allocated to that location in the Google Maps API, that address saved as the name of that location.

            </p>
            <div className={styles.icons}>
                <img src="/googlemaps.png" title="Google Maps" alt="Google Maps"/>
                <img src="/android.png" title="Android" alt="Android"/>
                <img src="/java.png" title="Java" alt="Java"/>
            </div>
            </div>
        

            <div>
                <h2> <a href="https://github.com/gratus00/Your-Location-Snapshot" target="_blank"  rel="noreferrer">Your Location Snapshot <span className={styles.arrow} aria-hidden="true">↗</span></a> </h2>
                <p> This app was created with a certain scenario in mind: imagine you are stuck in a place
                    that you are not familiar with. You have low battery and you must give precise location information to your family 
                    or friends that are searching for you. 
                    <br /><br />
                    Well, with <b>Your Location Snapshot</b>, you can open the app that has the following information:
                </p>
                    <ul>
                        <li>Latitude</li>
                        <li>Longitude</li>
                        <li>Accuracy of GPS data</li>
                        <li>Altitude</li>
                        <li>Address (if it exists).</li>
                    </ul> 
                <p>
                    and just take a screenshot. It is fast, accessible, does not cost large battery power,
                    and does not require any taps on a screen. 
                    
                    <br /><br />
                    Open. Screenshot.
                </p>
                <div className={styles.icons}>
                    <img src="/googlemaps.png" title="Google Maps" alt="Google Maps"/>
                    <img src="/android.png" title="Android" alt="Android"/>
                    <img src="/java.png" title="Java" alt="Java"/>
                </div>
            </div>
        </div>
    );
};

export default Projects;