// quiz.js – 150 insightful questions for mobile computing course
const questions = [
  {
    question: "What keyword declares an immutable variable in Kotlin?",
    choices: { "val": true, "var": false, "const": false, "final": false },
    feedback: "val creates a read-only reference. var is for mutable variables, const is for compile‑time constants, and final is Java, not Kotlin."
  },
  {
    question: "Which suffix tells Kotlin that an integer literal is a Long?",
    choices: { "L": true, "l": false, "long": false, "LL": false },
    feedback: "Use uppercase L (e.g., 1000L) for Long. Lowercase ‘l’ is discouraged because it looks like 1."
  },
  {
    question: "How do you explicitly make a decimal number a Float in Kotlin?",
    choices: { "Add suffix f or F": true, "Use float() function": false, "Add suffix D": false, "It is always a Float by default": false },
    feedback: "Literal decimals default to Double. To get a Float, write e.g. 3.14f or 3.14F."
  },
  {
    question: "What does the Elvis operator ?: do in Kotlin?",
    choices: { "Returns the left operand if it is not null, otherwise the right operand": true, "Checks for null and throws an exception": false, "Casts a value to the specified type": false, "Executes a block of code only if the value is not null": false },
    feedback: "The Elvis operator ?: is a null‑check shortcut: value ?: default."
  },
  {
    question: "Which function converts a String to a Double safely (returning null if not a number)?",
    choices: { "toDoubleOrNull()": true, "toDouble()": false, "parseDouble()": false, "toSafeDouble()": false },
    feedback: "toDoubleOrNull() returns null on failure, avoiding exceptions. toDouble() throws NumberFormatException."
  },
  {
    question: "How do you access the mathematical constant π in Kotlin?",
    choices: { "kotlin.math.PI": true, "Math.PI": false, "math.PI": false, "kotlin.math.pi": false },
    feedback: "The constant is PI inside kotlin.math. Java’s Math.PI works but uses the Java library."
  },
  {
    question: "What is the result of the integer division 15 / 4 in Kotlin?",
    choices: { "3": true, "3.75": false, "4": false, "3.0": false },
    feedback: "Integer division truncates the decimal. To get 3.75, use 15.0 / 4 or convert one operand to Double."
  },
  {
    question: "Which keyword defines a singleton in Kotlin?",
    choices: { "object": true, "singleton": false, "companion": false, "static": false },
    feedback: "Use object to create a Kotlin singleton. companion object behaves like Java’s static members but isn’t a singleton class itself."
  },
  {
    question: "How is a primary constructor declared in a Kotlin data class?",
    choices: { "In the class header after the class name": true, "Inside the class body using constructor()": false, "By a separate init block": false, "Data classes cannot have constructors": false },
    feedback: "The primary constructor is part of the class header: data class Person(val name: String)."
  },
  {
    question: "What does the @Composable annotation indicate?",
    choices: { "The function describes a piece of UI and can be recomposed": true, "The function is a coroutine": false, "It replaces findViewById": false, "It marks a function that runs on the UI thread": false },
    feedback: "@Composable tells the Compose compiler that the function emits UI and can be re‑executed when state changes."
  },
  {
    question: "Which method must be used to set the Compose UI content in an Activity?",
    choices: { "setContent { ... }": true, "setContentView(...)": false, "addView(...)": false, "startCompose(...)": false },
    feedback: "In a Compose Activity, you call setContent with a lambda that builds your UI tree."
  },
  {
    question: "Which composable arranges its children vertically?",
    choices: { "Column": true, "Row": false, "Box": false, "LazyColumn": false },
    feedback: "Column stacks children top to bottom. Row arranges horizontally, Box overlays them, and LazyColumn is a vertically scrolling list."
  },
  {
    question: "How do you make a composable fill the entire available width?",
    choices: { ".fillMaxWidth()": true, ".fillMaxSize()": false, ".width(100%)": false, ".matchParent()": false },
    feedback: "Modifier.fillMaxWidth() makes the composable as wide as its parent. fillMaxSize() fills both width and height."
  },
  {
    question: "What is the purpose of remember { … } in Compose?",
    choices: { "To retain a value across recompositions": true, "To survive process death": false, "To store data permanently on disk": false, "To remember the view hierarchy": false },
    feedback: "remember keeps a value alive during recompositions. For configuration changes (e.g., rotation), use rememberSaveable."
  },
  {
    question: "Which function converts a StateFlow into a Compose‑observable state?",
    choices: { "collectAsState()": true, "observeAsState()": false, "subscribeAsState()": false, "stateIn()": false },
    feedback: "collectAsState() collects the flow and updates a Compose State, triggering recomposition when a new value arrives."
  },
  {
    question: "What does the OutlinedTextField’s onValueChange do?",
    choices: { "Notifies the caller when the text changes so state can be updated": true, "Changes the text colour to green": false, "Triggers a network call": false, "Sets the label of the field": false },
    feedback: "onValueChange is a callback that delivers the new text, typically used to update a state variable."
  },
  {
    question: "What is the recommended way to manage a list that could contain thousands of items in Compose?",
    choices: { "LazyColumn": true, "Column with verticalScroll": false, "RecyclerView inside AndroidView": false, "GridView": false },
    feedback: "LazyColumn only composes the visible items, making it efficient for large lists. Column with verticalScroll composes everything at once."
  },
  {
    question: "How do you handle a button click in Compose?",
    choices: { "Pass a lambda to the onClick parameter": true, "Call setOnClickListener": false, "Use Button.onClick = {}": false, "Override onTouchEvent": false },
    feedback: "Button { onClick = { /* action */ } } – the click behaviour is defined declaratively in the composable."
  },
  {
    question: "What is the role of state hoisting in Compose?",
    choices: { "Moving state from a composable to its caller to make the composable stateless": true, "Moving state to the ViewModel to survive rotation": false, "Storing state in a global object": false, "Using remember to avoid recomposition": false },
    feedback: "State hoisting makes a composable stateless by accepting its value and event callbacks from the parent, improving reusability."
  },
  {
    question: "What does unidirectional data flow (UDF) mean in the context of Compose + ViewModel?",
    choices: { "Data flows down (ViewModel→UI), events flow up (UI→ViewModel)": true, "Data flows only from UI to ViewModel": false, "Data is never stored in the ViewModel": false, "Events are handled directly by the Repository": false },
    feedback: "UDF ensures a single source of truth and makes the app predictable: state descends, user actions ascend."
  },
  {
    question: "Which class should contain the business logic of an Android Compose screen?",
    choices: { "ViewModel": true, "Composable function": false, "Activity": false, "Repository": false },
    feedback: "ViewModel holds the business logic and exposes state to the UI. Composables should be as dumb as possible."
  },
  {
    question: "What does the Repository pattern abstract?",
    choices: { "The source of data (local, remote, cache)": true, "The navigation logic": false, "The UI theme": false, "The ViewModel class itself": false },
    feedback: "Repository provides a clean API for data operations, hiding details like whether data comes from a database or an API."
  },
  {
    question: "Which state container is recommended for exposing state from a ViewModel to Compose?",
    choices: { "StateFlow": true, "LiveData": false, "MutableList": false, "Channel": false },
    feedback: "StateFlow is a Kotlin‑native reactive stream that works seamlessly with Compose via collectAsState(). LiveData is older and less integrated."
  },
  {
    question: "What is the default thread for code launched with viewModelScope.launch?",
    choices: { "Main thread (Dispatcher.Main)": true, "IO thread (Dispatcher.IO)": false, "Default thread (Dispatcher.Default)": false, "A new thread": false },
    feedback: "viewModelScope uses Dispatchers.Main by default, but you can switch to IO for heavy work with withContext(Dispatchers.IO)."
  },
  {
    question: "What happens if you perform a long network call directly on the main thread in Android?",
    choices: { "The UI freezes and may cause an ANR (Application Not Responding)": true, "The call is automatically shifted to a background thread": false, "The app crashes immediately with a SecurityException": false, "Nothing – Android handles it gracefully": false },
    feedback: "Android enforces that long operations must not block the main thread. Doing so triggers an ANR after a few seconds."
  },
  {
    question: "Which annotation marks a Room entity?",
    choices: { "@Entity": true, "@Table": false, "@Database": false, "@Column": false },
    feedback: "Room uses @Entity to define a table. The class annotated with @Entity becomes a database table."
  },
  {
    question: "How do you declare a primary key with auto‑generation in Room?",
    choices: { "@PrimaryKey(autoGenerate = true)": true, "@AutoIncrement": false, "@Generate primary key": false, "@PrimaryKey(autoincrement = true)": false },
    feedback: "Set @PrimaryKey(autoGenerate = true) on the id field. Room then automatically increments the value."
  },
  {
    question: "What type should a DAO query return to observe live changes in the database?",
    choices: { "Flow<List<Item>>": true, "List<Item>": false, "LiveData<List<Item>>": false, "Single<List<Item>>": false },
    feedback: "Returning Flow from a @Query makes the UI automatically react to changes in the table. List returns data only once."
  },
  {
    question: "Why is the kapt plugin required when using Room?",
    choices: { "To process Room annotations at compile time and generate code": true, "To enable Kotlin coroutines": false, "To convert Kotlin to Java bytecode": false, "To sign the APK": false },
    feedback: "kapt (Kotlin Annotation Processing Tool) processes @Entity, @Dao, and @Database to generate the implementation classes needed by Room."
  },
  {
    question: "What is the recommended way to obtain a Room database instance to avoid multiple connections?",
    choices: { "Use a singleton pattern with companion object": true, "Call Room.databaseBuilder every time": false, "Inject it with Hilt": false, "Create a new database for each Activity": false },
    feedback: "A singleton ensures only one database instance exists, which is important for thread safety and performance."
  },
  {
    question: "What type of database does Supabase use under the hood?",
    choices: { "PostgreSQL": true, "SQLite": false, "Firestore": false, "MySQL": false },
    feedback: "Supabase provides a managed PostgreSQL database with a RESTful API, unlike Room which uses local SQLite."
  },
  {
    question: "Which Supabase key must NEVER be included in an Android app?",
    choices: { "service_role key": true, "anon public key": false, "Project URL": false, "JWT token": false },
    feedback: "The service_role key bypasses Row Level Security and has full database access. Only the anon key is safe for client apps."
  },
  {
    question: "What does Row Level Security (RLS) in Supabase control?",
    choices: { "Restricts which rows a user can read, insert, update, or delete": true, "Encrypts data at rest": false, "Manages user authentication": false, "Controls the number of database connections": false },
    feedback: "RLS policies define access rules per row; without them (or with open policies), your data may be exposed."
  },
  {
    question: "Which library is the standard for making HTTP calls in modern Android apps?",
    choices: { "Retrofit": true, "Volley": false, "OkHttp (alone)": false, "HttpURLConnection": false },
    feedback: "Retrofit – built on OkHttp – turns HTTP REST calls into Kotlin interface methods, dramatically reducing boilerplate."
  },
  {
    question: "What must a base URL end with when configuring Retrofit?",
    choices: { "A slash /": true, "The API version": false, "A question mark ?": false, "Nothing special": false },
    feedback: "Base URLs like 'https://api.example.com/' must end with /, otherwise Retrofit throws an exception."
  },
  {
    question: "Which annotation is used to add query parameters to a Retrofit GET request?",
    choices: { "@Query": true, "@Path": false, "@Body": false, "@Field": false },
    feedback: "@Query adds a single parameter to the URL, e.g., @Query(\"fields\") fields: String."
  },
  {
    question: "How do you load an image from a URL in Jetpack Compose?",
    choices: { "Use AsyncImage from the Coil library": true, "Use Picasso directly": false, "Use the built‑in Image composable with a URL": false, "Use BitmapFactory and display with Image": false },
    feedback: "Coil's AsyncImage is the de facto standard for Compose; it handles caching, loading, and placeholders natively."
  },
  {
    question: "What is the purpose of the compose‑navigation library?",
    choices: { "To manage navigation between composable screens": true, "To create bottom sheets": false, "To handle deep links only": false, "To replace ViewModel": false },
    feedback: "Navigation Compose provides a NavController and NavHost to define routes and transitions between composable destinations."
  },
  {
    question: "How are arguments passed to a destination in Navigation Compose?",
    choices: { "Using navArgument in the composable route and retrieving from backStackEntry": true, "By adding them to the Intent": false, "Through a shared ViewModel": false, "By storing them in SharedPreferences": false },
    feedback: "Routes like 'detail/{id}' are declared with navArgument, and the id is extracted from the backStackEntry’s arguments."
  },
  {
    question: "What is the main advantage of a Single‑Activity architecture in Compose apps?",
    choices: { "Simplified navigation, lifecycle, and state management": true, "Better performance than multiple Activities": false, "It is required by Compose": false, "It allows using multiple Fragments": false },
    feedback: "A single Activity hosting all composable screens reduces lifecycle complexity and is the recommended Compose pattern."
  },
  {
    question: "In the traditional Android view system, how do you connect a button in XML to Kotlin code?",
    choices: { "View Binding or findViewById": true, "Use @BindView annotation": false, "Call setButtonReference()": false, "It is automatic": false },
    feedback: "View Binding generates a binding class, while findViewById searches the view tree at runtime. Both link XML views to Kotlin code."
  },
  {
    question: "What is a fundamental difference between the XML approach and Jetpack Compose?",
    choices: { "Compose is declarative, XML is imperative": true, "Compose is only for animations": false, "XML has better performance for lists": false, "Compose cannot handle complex layouts": false },
    feedback: "Declarative means you describe the UI as a function of state; imperative means you manually change views when data changes."
  },
  {
    question: "Why should a composable function never contain side effects during the composition phase?",
    choices: { "Because composition can be called multiple times unpredictably": true, "Because side effects cause compile errors": false, "Because composables run on a background thread": false, "Side effects are allowed, they just need @SideEffect annotation": false },
    feedback: "Compose may run composition many times. Use side‑effect handlers like LaunchedEffect or SideEffect to run‑in a controlled way."
  },
  {
    question: "What is the correct way to run an asynchronous operation when a composable first enters composition?",
    choices: { "LaunchedEffect(Unit)": true, "Call launch directly in the composable": false, "Use a Button onClick": false, "Run it in remember": false },
    feedback: "LaunchedEffect with a constant key runs once when the composable enters the composition, and is automatically cancelled when it leaves."
  },
  {
    question: "How can you make a variable survive screen rotation in Compose?",
    choices: { "rememberSaveable { mutableStateOf(...) }": true, "remember { mutableStateOf(...) }": false, "SharedPreferences": false, "A ViewModel automatically survives rotation": false },
    feedback: "remember only survives recomposition, not configuration changes. rememberSaveable stores the state in the Bundle."
  },
  {
    question: "What does a sealed class UiState typically contain?",
    choices: { "Subclasses like Loading, Success, Error to represent different UI states": true, "Only error messages": false, "A list of composables": false, "The current navigation route": false },
    feedback: "A sealed class is perfect for exhaustive handling of states with when – you can represent idle, loading, data, and error in one type."
  },
  {
    question: "In which layer does a ViewModel reside in the recommended architecture?",
    choices: { "Presentation layer": true, "Data layer": false, "Domain layer": false, "UI layer": false },
    feedback: "ViewModel belongs to the presentation layer: it prepares data for the UI and reacts to user events."
  },
  {
    question: "Which dependency allows you to call viewModel() directly inside a composable?",
    choices: { "lifecycle-viewmodel-compose": true, "activity-compose": false, "compose-runtime": false, "lifecycle-runtime-compose": false },
    feedback: "The lifecycle-viewmodel-compose artifact provides the viewModel() composable function to obtain a ViewModel scoped to the NavBackStackEntry or Activity."
  },
  {
    question: "What is the purpose of derivedStateOf in Compose?",
    choices: { "To compute a state value only when its dependent states change": true, "To store a constant value": false, "To replace mutableStateOf": false, "To create a StateFlow": false },
    feedback: "derivedStateOf avoids unnecessary recompositions by recalculating the value only when the underlying State objects actually change."
  },
  {
    question: "How do you disable a button in Compose when a condition is false?",
    choices: { "Set enabled = condition in the Button parameters": true, "Use Modifier.disabled()": false, "Call button.setEnabled(false)": false, "Wrap it in an if block": false },
    feedback: "Button(enabled = nome.isNotBlank()) { ... } – the button appears dimmed and is not clickable."
  },
  {
    question: "What is the recommended Kotlin way to handle an operation that might throw an exception in a coroutine?",
    choices: { "Wrap the calling code in try-catch": true, "Use .let": false, "Ignore all exceptions": false, "Call .safe()": false },
    feedback: "Inside a coroutine, try-catch works normally. For structured error handling, catch the exception around the specific suspend call."
  },
  {
    question: "In a traditional Activity with XML, what does R.id.buttonOlá refer to?",
    choices: { "The resource identifier for a view defined in the XML layout": true, "A string resource": false, "A colour value": false, "A dimension": false },
    feedback: "R.id.x is generated from the android:id attribute in XML, allowing you to find that view in code."
  },
  {
    question: "How does a LazyColumn improve performance compared to a Column?",
    choices: { "It only composes and lays out visible items": true, "It caches items to disk": false, "It uses a separate thread": false, "It loads all items at once but in batches": false },
    feedback: "LazyColumn avoids composing off‑screen items, saving memory and CPU. This is the Compose equivalent of RecyclerView."
  },
  {
    question: "What does the Modifier.clickable { ... } do?",
    choices: { "Makes the composable respond to clicks with the given lambda": true, "Adds a ripple effect without click handling": false, "Makes the composable focusable": false, "Disables the composable": false },
    feedback: "clickable is a convenience that combines indication (ripple) and onClick handling."
  },
  {
    question: "What is the primary purpose of Gradle in an Android project?",
    choices: { "Manage dependencies, build configurations, and compilation": true, "Write Kotlin code": false, "Design the user interface": false, "Manage the Android emulator": false },
    feedback: "Gradle scripts (build.gradle.kts) define SDK versions, dependencies, and plugins that automate the build process."
  },
  {
    question: "What does android:permission.INTERNET in the manifest enable?",
    choices: { "The application to open network sockets": true, "Access to the device camera": false, "Read external storage": false, "Install other apps": false },
    feedback: "Without INTERNET permission, any network operation (Retrofit, Supabase calls) will fail with a security exception."
  },
  {
    question: "In a Compose app, where should the business logic that decides what to display live?",
    choices: { "ViewModel": true, "Composable function": false, "Activity": false, "Repository": false },
    feedback: "The ViewModel processes data, validates input, and prepares the state for the UI. The UI only reflects that state."
  },
  {
    question: "What is the risk of putting all your code (UI, logic, networking) into a single composable function?",
    choices: { "It becomes hard to test, maintain, and reuse, and may cause performance issues": true, "There is no risk – it is the recommended pattern": false, "The app will not compile": false, "It only affects code readability, not functionality": false },
    feedback: "Separation of concerns is key. Monolithic composables become a nightmare as the app grows."
  },
  {
    question: "Why should you use viewModelScope instead of GlobalScope in a ViewModel?",
    choices: { "viewModelScope is automatically cancelled when the ViewModel is cleared, preventing leaks": true, "GlobalScope is deprecated": false, "viewModelScope is faster": false, "GlobalScope does not support coroutines": false },
    feedback: "GlobalScope’s coroutines are not tied to any lifecycle and can cause memory leaks. viewModelScope respects the ViewModel’s lifecycle."
  },
  {
    question: "What does the @PrimaryKey annotation without autoGenerate do in Room?",
    choices: { "Makes the field a primary key that you must set manually": true, "Automatically generates values": false, "Creates a composite key": false, "It is ignored without autoGenerate": false },
    feedback: "If autoGenerate = false (default), you must assign an ID manually before inserting. autoGenerate = true lets Room assign it."
  },
  {
    question: "Which tool is used in Android Studio to create and manage virtual devices for testing?",
    choices: { "Device Manager (AVD Manager)": true, "Android SDK Manager": false, "Gradle": false, "ADB": false },
    feedback: "The AVD (Android Virtual Device) Manager lets you create emulators with various API levels and configurations."
  },
  {
    question: "How do you display a simple text string in Jetpack Compose?",
    choices: { "Text(\"Hello\")": true, "TextView(\"Hello\")": false, "Label(\"Hello\")": false, "string(\"Hello\")": false },
    feedback: "Text is the basic composable for displaying styled text. It replaces TextView from the old system."
  },
  {
    question: "What does ContentScale.Fit do when applied to an image?",
    choices: { "Scales the image uniformly to fit inside the bounds, maintaining aspect ratio": true, "Crops the image to fill the bounds": false, "Stretches the image to fill regardless of ratio": false, "Displays the image at its original size": false },
    feedback: "Fit ensures the entire image is visible inside the container, while Crop may cut off parts to fill the area."
  },
  {
    question: "In Supabase, how do you retrieve all items from a table using the Kotlin client?",
    choices: { "supabase.from(\"itens\").select().decodeList<Item>()": true, "supabase.query(\"itens\").fetch()": false, "supabase.get(\"itens\")": false, "supabase.execute(\"SELECT * FROM itens\")": false },
    feedback: "The Supabase postgrest plugin translates .from().select() into a REST call to PostgREST, returning the rows."
  },
  {
    question: "What is the main benefit of using GsonConverterFactory with Retrofit?",
    choices: { "Automatically converts JSON response bodies into Kotlin data classes": true, "Enables encryption of network traffic": false, "Adds caching headers": false, "Converts XML to JSON": false },
    feedback: "Without a converter factory, Retrofit would only return raw strings or ResponseBody. Gson serialization is essential."
  },
  {
    question: "Which of the following correctly defines a sealed class UiState in Kotlin?",
    choices: { "sealed class UiState { object Loading : UiState(); data class Success(val data: Data) : UiState() }": true, "enum class UiState { LOADING, SUCCESS }": false, "abstract class UiState": false, "open class UiState { }": false },
    feedback: "sealed class lets you define a closed hierarchy with possibly data classes; enums are simpler but lack per‑state data."
  },
  {
    question: "How do you apply Material 3 theme colours to your composables?",
    choices: { "Use MaterialTheme.colorScheme inside composables": true, "Set a global style in XML": false, "Colours are applied automatically": false, "Use Modifier.color() with hardcoded values": false },
    feedback: "MaterialTheme.colorScheme provides access to primary, secondary, surface, etc., ensuring consistency."
  },
  {
    question: "What is the recommended approach when a composable needs data from a ViewModel?",
    choices: { "Collect the ViewModel’s StateFlow as Compose state and pass values down": true, "Call the ViewModel directly inside the composable’s layout": false, "Use a global variable": false, "Make the composable launch its own coroutine to fetch data": false },
    feedback: "The ViewModel exposes a StateFlow, the composable collects it with collectAsState(), and the child composables receive plain parameters."
  },
  {
    question: "Why might you need to set a ContentDescription on an AsyncImage?",
    choices: { "For accessibility, to describe the image to screen readers": true, "To enable caching": false, "To specify the image URL": false, "To set the image size": false },
    feedback: "Content description helps visually impaired users. Even a null description should be provided consciously."
  },
  {
    question: "What does the spacing parameter do in Arrangement.spacedBy() for a LazyColumn?",
    choices: { "Adds a fixed space between each item": true, "Sets the padding around the whole list": false, "Controls the scroll speed": false, "Adds a divider between items": false },
    feedback: "Arrangement.spacedBy(8.dp) puts an 8‑dp gap between consecutive items in a vertical or horizontal layout."
  },
  {
    question: "In the countries exercise, which fields were requested from the REST Countries API?",
    choices: { "name,flags": true, "name,capital": false, "name,population,flag": false, "all": false },
    feedback: "Using ?fields=name,flags reduces the response size and matches the data classes Name and Flags."
  },
  {
    question: "What does the kapt plugin do in an Android project?",
    choices: { "It processes Kotlin annotations to generate Java or Kotlin source files": true, "It compiles Kotlin code to native binaries": false, "It packages the APK": false, "It manages dependencies": false },
    feedback: "kapt is needed for annotation processors like Room’s that generate code at compile time."
  },
  {
    question: "How do you make a composable state survive process death without a ViewModel?",
    choices: { "Use rememberSaveable": true, "Use remember": false, "Use SharedPreferences": false, "It is impossible without a ViewModel": false },
    feedback: "rememberSaveable stores the value in the saved instance state Bundle, which persists across process death."
  },
  {
    question: "Why is it bad practice to call a suspend function directly from a composable?",
    choices: { "Composables can be called many times and should not have side effects; use LaunchedEffect": true, "Because suspend functions are only allowed in ViewModels": false, "It always crashes the app": false, "It works fine, but it's slower": false },
    feedback: "Composable functions should be side‑effect free. Use LaunchedEffect or callbacks to trigger suspending work outside composition."
  },
  {
    question: "Which pattern ensures that a ViewModel can be created with custom dependencies (e.g., a Repository)?",
    choices: { "ViewModelProvider.Factory": true, "Hilt": false, "AndroidViewModel": false, "Companion object factory method": false },
    feedback: "Implementing a Factory class allows you to pass arguments to the ViewModel constructor when using viewModel() in Compose."
  },
  {
    question: "What is the benefit of using val over var for variables that don’t change?",
    choices: { "Makes the code safer and the intent clearer, preventing accidental mutation": true, "Improves performance dramatically": false, "Allows the variable to be used in string templates": false, "It is required by Compose": false },
    feedback: "Immutability reduces bugs; val also enables smart casting and is idiomatic Kotlin."
  },
  {
    question: "How can you add a top app bar with a title in a Compose screen using Material 3?",
    choices: { "Use TopAppBar from androidx.compose.material3": true, "Use Toolbar from XML": false, "Use ActionBar composable": false, "Add a Text at the top of Column": false },
    feedback: "TopAppBar is the M3 equivalent of the old Toolbar. It integrates with Scaffold for a standard layout."
  },
  {
    question: "What does the modifier Modifier.background(Color.Red) do?",
    choices: { "Paints the background of the composable with the given colour": true, "Changes the text colour to red": false, "Sets the system status bar colour": false, "Draws a red border": false },
    feedback: "Modifier.background draws a rectangle behind the content. Use it inside Box, Column, etc., to add colour."
  },
  {
    question: "In a Room database, what happens if the database version number is increased without adding a migration?",
    choices: { "The app crashes because Room cannot resolve the schema change": true, "Room automatically drops all tables": false, "Room keeps the old schema and ignores the version": false, "The database is recreated from scratch": false },
    feedback: "If you bump the version without a Migration, Room throws an IllegalStateException. Use fallbackToDestructiveMigration() during development."
  },
  {
    question: "Which Kotlin function is used to calculate the power of a number?",
    choices: { "x.pow(n) or x.toDouble().pow(n)": true, "Math.pow(x,n)": false, "x^n": false, "x.power(n)": false },
    feedback: "Kotlin’s kotlin.math.pow is an extension on Double. For Int, convert to Double first: 2.0.pow(3)."
  },
  {
    question: "How do you create a two‑column layout in Compose without a LazyVerticalGrid?",
    choices: { "Use Row with two children that each fill half the width": true, "Use GridColumn": false, "Use FlexColumn": false, "Use ConstraintLayout": false },
    feedback: "A Row with Modifier.weight(1f) on each child creates equal‑width columns."
  },
  {
    question: "What is the default value of a StateFlow before any value is set?",
    choices: { "The initial value passed to MutableStateFlow()": true, "null": false, "Empty": false, "It has no value until set": false },
    feedback: "MutableStateFlow always requires an initial value; that value is immediately available to collectors."
  },
  {
    question: "Which function should you use to run a side effect (e.g., logging) every time a particular state changes inside a composable?",
    choices: { "LaunchedEffect(key)": true, "SideEffect": false, "DisposableEffect": false, "rememberCoroutineScope()": false },
    feedback: "LaunchedEffect restarts its block whenever the key changes. SideEffect runs after every successful composition."
  },
  {
    question: "What is the purpose of the @Preview annotation?",
    choices: { "To show a composable in the Android Studio design view without running the app": true, "To take a screenshot of the app": false, "To mark a function as a test": false, "To enable experimental features": false },
    feedback: "@Preview allows you to see your composable in the IDE preview pane, speeding up UI development."
  },
  {
    question: "How do you programmatically navigate to a ‘details’ screen with an id argument in Compose Navigation?",
    choices: { "navController.navigate(\"details/$id\")": true, "startActivity(Intent(this, DetailsActivity::class.java))": false, "navController.push(\"details\", id)": false, "composable.navigateTo(\"details\")": false },
    feedback: "You build the route string with the actual id, matching the pattern defined in composable('details/{id}')."
  },
  {
    question: "What does the Modifier.weight() do inside a Row or Column?",
    choices: { "Distributes available space proportionally among siblings": true, "Makes the composable heavier": false, "Sets the absolute width of the composable": false, "Adds a spacer": false },
    feedback: "Modifier.weight(1f) fills the remaining space after fixed‑size siblings. It’s essential for flexible layouts."
  },
  {
    question: "In the traditional Android approach, what is the purpose of setContentView?",
    choices: { "To inflate an XML layout and attach it to the Activity’s window": true, "To start another Activity": false, "To set the background colour": false, "To initialise the ViewModel": false },
    feedback: "setContentView(R.layout.activity_main) loads the XML, creates the view hierarchy, and draws it on screen."
  },
  {
    question: "Why should a DAO method that returns a Flow be observed instead of called once?",
    choices: { "Because Room emits an updated list automatically whenever the underlying data changes": true, "Flow methods are asynchronous and must be collected": false, "Flow guarantees real‑time updates via WebSocket": false, "It prevents memory leaks": false },
    feedback: "Room’s Flow support makes the database a reactive source; any INSERT/DELETE/UPDATE triggers a new emission."
  },
  {
    question: "Which one is a correct Compose way to implement a simple list of strings?",
    choices: { "LazyColumn { items(list) { Text(it) } }": true, "Column { list.forEach { Text(it) } }": false, "RecyclerView with StringAdapter": false, "ScrollView { linearLayout { for } }": false },
    feedback: "LazyColumn items() composes only the visible items. Column + forEach composes all items, even if off‑screen."
  },
  {
    question: "What does it mean that Compose is ‘unidirectional data flow’ (UDF)?",
    choices: { "State flows from ViewModel to UI, and events flow from UI to ViewModel": true, "Data never changes direction": false, "UI components only read data, never emit events": false, "You can only use one ViewModel per composable": false },
    feedback: "UDF enforces a clear cycle: user actions go up via callbacks, and the new state comes back down to the UI."
  },
  {
    question: "How do you add a circular progress indicator in Compose?",
    choices: { "CircularProgressIndicator()": true, "ProgressBar()": false, "LoadingSpinner()": false, "LinearProgressIndicator() set to indeterminate": false },
    feedback: "CircularProgressIndicator() is indeterminate by default and shows a spinning circle. LinearProgressIndicator is a horizontal bar."
  },
  {
    question: "What is the effect of using Modifier.fillMaxSize() on a Column?",
    choices: { "The Column occupies the whole available width and height of its parent": true, "The Column fills only the width": false, "The Column fills only the height": false, "The Column’s children become full size": false },
    feedback: "fillMaxSize() sets both width and height to maximum. Use fillMaxWidth() or fillMaxHeight() for only one axis."
  },
  {
    question: "Why is it important to use the correct dispatcher (e.g., Dispatchers.IO) when calling a REST API?",
    choices: { "To avoid blocking the main thread and causing UI freezes": true, "Because Retrofit requires it": false, "To speed up network requests": false, "To encrypt the connection": false },
    feedback: "By default, viewModelScope.launch runs on Main. With withContext(Dispatchers.IO) you shift the blocking I/O off the main thread."
  },
  {
    question: "What should you do if a user leaves an OutlinedTextField empty but tries to click the calculate button?",
    choices: { "Validate the input (e.g., using toDoubleOrNull()) and show a friendly message": true, "Let the app crash": false, "Automatically set the value to 0": false, "Disable the button based on the field content": false },
    feedback: "Both validation and disabling the button (enabled = nome.isNotBlank()) are good UX practices."
  },
  {
    question: "In the Supabase exercise, what does the create policy 'Permitir leitura publica' for select using (true) do?",
    choices: { "Allows anyone to read all rows in that table": true, "Only the owner can read the rows": false, "Blocks all reads": false, "Enables Row Level Security but with no effect": false },
    feedback: "using (true) means the policy always passes check, making the table publicly readable. It’s a simple policy for learning."
  },
  {
    question: "What is the main reason to use a base URL ending with / in Retrofit?",
    choices: { "Retrofit requires it to correctly resolve endpoint paths": true, "It’s just a convention, not needed": false, "To avoid adding a version number": false, "Because OkHttp mandates it": false },
    feedback: "If the base URL doesn’t end with /, Retrofit will throw an exception when building the service."
  },
  {
    question: "Which annotation marks a function as a Room delete operation?",
    choices: { "@Delete": true, "@Remove": false, "@Query(\"DELETE FROM ...\")": false, "@DeleteQuery": false },
    feedback: "@Delete is a convenience annotation that deletes an entity based on its primary key. @Query with a DELETE statement also works."
  },
  {
    question: "What is a common reason for a white screen appearing in an emulator after running a Compose app?",
    choices: { "Missing setContent in the Activity or a composable that returns nothing": true, "The emulator is not connected to the internet": false, "The app uses a dark theme": false, "Compose is not compatible with that API level": false },
    feedback: "If you forget to call setContent or your composable function renders nothing (e.g., just a Container), you’ll see a blank screen."
  },
  {
    question: "Which function from kotlin.math returns the absolute value of a number?",
    choices: { "absoluteValue": true, "abs": false, "mathAbs": false, "positiveValue": false },
    feedback: "Kotlin provides absoluteValue for both Int and Double. There is no abs function in kotlin.math (Java’s Math.abs exists but is discouraged)."
  },
  {
    question: "In MVVM, what is the ViewModel’s responsibility regarding the Repository?",
    choices: { "The ViewModel calls the Repository to fetch or update data, never accessing the database or network directly": true, "The ViewModel creates the Repository instance": false, "The ViewModel is the Repository": false, "The ViewModel observes the Repository’s raw network status": false },
    feedback: "Separation of concerns: ViewModel uses the Repository abstraction; the concrete data source is hidden behind it."
  },
  {
    question: "What does the property delegation keyword 'by' do in Compose state declarations?",
    choices: { "It allows direct read/write access to the underlying MutableState value without .value": true, "It delegates to a coroutine scope": false, "It creates a copy of the state": false, "It makes the variable observable by an Observer": false },
    feedback: "var name by remember { mutableStateOf(\"\") } means reading name automatically calls getValue(), and setting calls setValue()."
  },
  {
    question: "Which Kotlin feature allows you to avoid explicit null checks when accessing properties?",
    choices: { "Safe call operator ?. and let": true, "The !! operator": false, "Type casting with as?": false, "The ::class syntax": false },
    feedback: "Using ?. or ?.let { } handles nullability gracefully. !! throws an exception if the value is null."
  },
  {
    question: "In a Compose app that loads a user asynchronously, what should the UI show before data arrives?",
    choices: { "A loading indicator (e.g., CircularProgressIndicator)": true, "An empty row": false, "Nothing – wait silently": false, "The previous user’s data": false },
    feedback: "Always provide feedback; a spinner or skeleton UI informs the user that the app is working."
  },
  {
    question: "What is the role of the @Volatile annotation in a Room database singleton?",
    choices: { "It ensures that multiple threads immediately see the updated instance reference": true, "It prevents the database from being corrupted": false, "It makes the database thread‑safe for writing": false, "It is required by Kotlin for all singletons": false },
    feedback: "@Volatile guarantees visibility of the INSTANCE variable across threads, so the singleton pattern works correctly."
  },
  {
    question: "What does the ifEmpty parameter in a LazyColumn’s items do?",
    choices: { "No such parameter exists; you handle empty state manually": true, "Displays a placeholder when the list is empty": false, "N/A": false, "Shows a default message if no data": false },
    feedback: "LazyColumn does not have an ifEmpty. You must conditionally show a different composable when the list is empty."
  },
  {
    question: "How can you make an OutlinedTextField accept only numbers?",
    choices: { "Use a TextField with KeyboardType.Number and validate input": true, "Set inputType=\"number\" in XML": false, "Use a NumberField composable": false, "It is not possible in Compose": false },
    feedback: "OutlinedTextField’s keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number) hints a numeric keyboard, but validation is still needed."
  },
  {
    question: "Which Kotlin standard library function is used to apply a transformation to an object and return the result?",
    choices: { "let": true, "apply": false, "also": false, "run": false },
    feedback: "let passes the object as a parameter (it) and returns the lambda result. apply returns the object itself."
  },
  {
    question: "What does using = true in a Supabase RLS policy mean?",
    choices: { "The policy always allows the operation, useful for public data": true, "The policy is disabled": false, "Only authenticated users can perform the action": false, "The policy applies only to new rows": false },
    feedback: "using (true) creates a permissive check; with check (true) allows insertion/update unconditionally."
  },
  {
    question: "Which range expression includes both endpoints?",
    choices: { "0..9": true, "0 until 9": false, "0 downTo 9": false, "0..<9": false },
    feedback: "0..9 creates a closed range (0 to 9). 0 until 9 excludes 9. 0..<9 is a new operator also excluding 9."
  },
  {
    question: "What does the Kotlin function repeat(10) { ... } do?",
    choices: { "Executes the block 10 times": true, "Creates a list of 10 copies": false, "Repeats a string 10 times": false, "Calls the lambda every 10 milliseconds": false },
    feedback: "repeat(n) is a top‑level function that runs the given lambda n times."
  },
  {
    question: "In Compose, how do you prevent a column from being scrollable while its content overflows?",
    choices: { "By not adding verticalScroll to the modifier": true, "By setting isScrollable = false": false, "By using a LazyColumn instead": false, "Content overflow is allowed, it just clips": false },
    feedback: "A plain Column does not scroll. If content exceeds the screen, it’s clipped unless you add Modifier.verticalScroll(rememberScrollState())."
  },
  {
    question: "Why is it beneficial to use a separate data class for UI state rather than multiple StateFlow variables?",
    choices: { "It ensures that all pieces of state are updated atomically and consistently": true, "It reduces memory usage": false, "It makes the code compile faster": false, "Compose requires a single StateFlow": false },
    feedback: "A single data class avoids inconsistent states where, for example, isLoading is false but error is still set."
  },
  {
    question: "What is a correct way to handle a network error in a Repository and propagate it to the ViewModel?",
    choices: { "Wrap the Retrofit call in try-catch and catch exceptions, then return a Result or sealed class": true, "Let the exception crash the app": false, "Use an error‑handling callback": false, "Always return null on failure": false },
    feedback: "Using try-catch or Kotlin’s Result is clean; the ViewModel can then map it to a UiState.Error."
  },
  {
    question: "Which composable is used to create an outlined text field with a label?",
    choices: { "OutlinedTextField": true, "TextField": false, "EditText": false, "InputField": false },
    feedback: "OutlinedTextField is the Material 3 styled text input. TextField is the filled variant. Both accept a label parameter."
  },
  {
    question: "What does the LaunchedEffect(Unit) block guarantee?",
    choices: { "The block runs once when the composable enters composition and is cancelled when it leaves": true, "It runs on every recomposition": false, "It only runs when a button is clicked": false, "It replaces the ViewModel’s init block": false },
    feedback: "LaunchedEffect with a constant key runs on first composition. When the composable is removed, the coroutine is automatically cancelled."
  },
  {
    question: "What does Modifier.padding(16.dp) add to a composable?",
    choices: { "16 density‑pixels of internal space on all four sides": true, "A margin of 16 pixels": false, "A border of 16dp": false, "Spacing between this composable and its parent": false },
    feedback: "padding in Compose adds space around the content inside the composable. Use Spacer for between composables."
  },
  {
    question: "Which modifier should you apply to make a composable clickable?",
    choices: { "Modifier.clickable { ... }": true, "Modifier.onClick { ... }": false, "Modifier.pointerInput(Unit) { detectTapGestures }": false, "Modifier.tap { }": false },
    feedback: "clickable is a high‑level modifier that handles touch, keyboard, and accessibility click actions."
  },
  {
    question: "In Room, what does the @Query(\"SELECT * FROM itens ORDER BY nome ASC\") annotation do?",
    choices: { "Defines a custom SQL query that returns a sorted list of all items": true, "Automatically sorts the database table": false, "Creates an index": false, "Selects items where nome = ASC": false },
    feedback: "Room @Query runs the provided SQL statement. Sorting can also be done in Kotlin code after fetching."
  },
  {
    question: "What is the primary benefit of using Compose’s LazyColumn over the old RecyclerView?",
    choices: { "Simpler, less boilerplate code, and better integration with Compose state": true, "Higher FPS": false, "Native support for pagination": false, "Automatically handles complex animations": false },
    feedback: "LazyColumn eliminates adapters and view holders, and works directly with state‑driven recomposition."
  },
  {
    question: "What does the @transaction annotation do in a Room DAO?",
    choices: { "Ensures all operations in the method run inside a single database transaction": true, "Marks a method as asynchronous": false, "Prevents the database from being closed": false, "Automatically rolls back on success": false },
    feedback: "@Transaction groups multiple database operations so they either all succeed or are rolled back together."
  },
  {
    question: "Which Kotlin scope function is useful for initialising an object and returning the object itself?",
    choices: { "apply": true, "let": false, "also": false, "run": false },
    feedback: "apply sets properties inside the lambda and returns the same object, often used for configuration."
  },
  {
    question: "How can you observe a StateFlow from a composable without using collectAsState()?",
    choices: { "You can use produceState or collect inside LaunchedEffect, but collectAsState() is the idiomatic way": true, "Use LiveData instead": false, "Use Flow.observe()": false, "StateFlow cannot be observed from a composable otherwise": false },
    feedback: "collectAsState() is the standard because it handles lifecycle and recomposition. Manual collection inside LaunchedEffect is possible but more verbose."
  },
  {
    question: "What is the effect of adding Modifier.weight(1f) to a child inside a Column?",
    choices: { "In a Column, weight distributes height; in a Row, width": true, "weight works only in Row; in Column it does nothing": false, "It makes the child occupy the whole screen width": false, "The child fills the remaining vertical space after other children": false },
    feedback: "Modifier.weight is valid in both Column and Row; it distributes the main axis space proportionally."
  },
  {
    question: "Why is it recommended to avoid using !! (force unwrap) on nullable values?",
    choices: { "It throws a NullPointerException if the value is null, crashing the app": true, "It prevents null checks": false, "It makes the code slower": false, "It is only allowed in test code": false },
    feedback: "!! bypasses Kotlin’s null safety. Use safe call ?. or provide a default with Elvis operator instead."
  },
  {
    question: "How do you style a Text composable with the Material 3 headline style?",
    choices: { "Text(text, style = MaterialTheme.typography.headlineSmall)": true, "Text(text).headlineSmall()": false, "Text(text, theme = MaterialTheme.headline)": false, "HeadlineText(text)": false },
    feedback: "MaterialTheme.typography provides predefined text styles like headlineSmall, bodyLarge, etc."
  },
  {
    question: "What does the @Serializable annotation do when used with a Kotlin data class?",
    choices: { "Enables kotlinx.serialization to convert the class to/from JSON without Gson": true, "Marks the class as a database entity": false, "Allows the class to be passed between Activities": false, "Forces the class to be a singleton": false },
    feedback: "@Serializable belongs to kotlinx.serialization, an alternative to Gson that works natively with Kotlin multiplatform projects."
  },
  {
    question: "Why should the ViewModel not hold a reference to a Composable or View?",
    choices: { "To avoid memory leaks and keep the ViewModel reusable across configuration changes": true, "Because it causes compile errors": false, "The ViewModel is destroyed with the Activity": false, "Composables are not objects": false },
    feedback: "ViewModels survive rotation; holding a reference to the old UI context would cause leaks and crashes."
  },
  {
    question: "What is a sealed class advantage over an enum for UI state?",
    choices: { "Sealed class subclasses can hold different data for each state (e.g., error message)": true, "Sealed classes are faster": false, "Enums cannot have methods": false, "Sealed classes don’t need a when branch for each case": false },
    feedback: "A Success state can carry the data object, while Error carries a message – enums can’t store different types per instance."
  },
  {
    question: "In a ViewModel, why should MutableStateFlow be private?",
    choices: { "So only the ViewModel can update the state, preserving unidirectional data flow": true, "Because private fields are faster": false, "It prevents compilation errors": false, "It is not required, but it’s a convention": false },
    feedback: "Exposing only the read‑only StateFlow prevents external code from bypassing the ViewModel’s logic and mutating state directly."
  },
  {
    question: "Which CoroutineScope should be used to launch coroutines that need to run even after the composable leaves composition?",
    choices: { "A custom CoroutineScope managed manually, or rememberCoroutineScope() with careful cancellation": true, "viewModelScope": false, "LaunchedEffect": false, "GlobalScope": false },
    feedback: "LaunchedEffect is cancelled on removal. For long‑running tasks, use a remembered CoroutineScope and cancel it manually when done."
  },
  {
    question: "What does the Modifier.clipToBounds() do?",
    choices: { "Clips the drawing of children to the composable’s bounds": true, "Prevents the composable from being clicked": false, "Cuts off text that is too long": false, "Rounds the corners of the composable": false },
    feedback: "By default, some composables clip; clipToBounds() ensures that any drawing outside the bounds is hidden."
  },
  {
    question: "Which statement about Compose recomposition is true?",
    choices: { "Only composables that read a changed State value are recomposed": true, "All composables in the tree are recomposed on every state change": false, "Recomposition only happens when the user clicks a button": false, "Recomposition is triggered manually by calling invalidate()": false },
    feedback: "Compose is smart – it skips recomposition of functions whose inputs haven’t changed."
  },
  {
    question: "How do you display a Divider between items in a LazyColumn?",
    choices: { "Add a HorizontalDivider(Modifier.fillMaxWidth()) inside the items block after each item": true, "Set showDividers = true": false, "Use a DividerItemDecoration": false, "LazyColumn handles dividers automatically": false },
    feedback: "You can add a HorizontalDivider composable between items, or use sticky headers to create section dividers."
  },
  {
    question: "What does the .dp extension represent in Compose?",
    choices: { "Density‑independent pixels, a unit that scales across screen densities": true, "Device pixels": false, "A derived property for double": false, "A modifier that adds padding": false },
    feedback: "16.dp converts the number to a Dp value, which Compose uses for layout, independent of screen density."
  },
  {
    question: "Which function from the Retrofit library builds the actual implementation of the API interface?",
    choices: { "Retrofit.Builder().create(ApiService::class.java)": true, "Retrofit.generate()": false, "ApiService::class.newInstance()": false, "GsonConverterFactory.create()": false },
    feedback: "create() uses Java Proxy to dynamically implement the interface, delegating calls to Retrofit’s HTTP engine."
  },
  {
    question: "Why is it important that the Compose function that uses collectAsState() is free of heavy computations?",
    choices: { "Because collectAsState() triggers recomposition; heavy work inside would cause jank": true, "Compose functions cannot contain calculations": false, "collectAsState() runs on a background thread": false, "It is not important; Compose handles performance automatically": false },
    feedback: "Keep composable bodies lightweight. Move heavy transformations to the ViewModel or use derivedStateOf."
  },
  {
    question: "What is the best way to pass data between screens in Jetpack Compose navigation?",
    choices: { "Use navigation arguments or a shared ViewModel scoped to a NavGraph or Activity": true, "Store data in a global object": false, "Save to a file and read it": false, "Use an Intent extra": false },
    feedback: "Navigation arguments are type‑safe for simple data; a shared ViewModel is useful when multiple screens need the same data (e.g., a wizard)."
  },
  {
    question: "What is the purpose of the 'bottomBar' parameter in Scaffold?",
    choices: { "To place a bottom navigation bar or any composable at the bottom of the screen": true, "To set the system navigation bar colour": false, "To add a sticky footer inside a LazyColumn": false, "To define the height of the navigation bar": false },
    feedback: "Scaffold’s bottomBar slot is commonly used with NavigationBar to implement tab navigation."
  },
  {
    question: "In the context of coroutines, what does 'suspend' indicate?",
    choices: { "The function can pause its execution without blocking the thread": true, "The function runs on a background thread": false, "The function must be called from a composable": false, "The function is asynchronous like a callback": false },
    feedback: "suspend functions are cooperative; they suspend at suspension points and resume later, keeping the thread free."
  },
  {
    question: "Which Composable provides a Material 3 surface with a background colour?",
    choices: { "Surface": true, "Card": false, "Box with background": false, "MaterialTheme": false },
    feedback: "Surface applies the surface colour from MaterialTheme and elevation. Card is a specialisation of Surface with extra styles."
  },
  {
    question: "What is the Kotlin equivalent of Java’s switch statement?",
    choices: { "when expression": true, "if-else chain": false, "match": false, "select": false },
    feedback: "Kotlin’s when is more powerful than switch; it can match types, ranges, and arbitrary expressions."
  },
  {
    question: "What is the recommended way to make a network request in a ViewModel using Retrofit?",
    choices: { "Launch a coroutine with viewModelScope and call the suspend function from the Repository": true, "Use AsyncTask": false, "Call the method directly; Retrofit handles threading": false, "Use kotlinx.coroutines.runBlocking": false },
    feedback: "Retrofit’s suspend functions are designed to be called from coroutines; viewModelScope provides the correct lifecycle."
  },
  {
    question: "How do you create a rounded corner background in Compose?",
    choices: { "Use Modifier.clip(RoundedCornerShape(8.dp)).background(color)": true, "Set cornerRadius property on the background modifier": false, "Apply a border with curved corners": false, "Use a Card composable (Card automatically clips)": false },
    feedback: "clip with a shape first, then background, creates a rounded rectangle. Card also provides rounded corners by default."
  },
  {
    question: "What is the advantage of using rememberCoroutineScope() over LaunchedEffect?",
    choices: { "It allows you to launch coroutines in response to user actions while still tied to composition": true, "It is faster": false, "It runs on a background thread by default": false, "It survives configuration changes": false },
    feedback: "rememberCoroutineScope() gives you a scope that is cancelled when the composable leaves composition, perfect for onClick launches."
  },
  {
    question: "When should you use requireContext() in Compose?",
    choices: { "When you need the Android Context, e.g., to show a Toast, inside a composable": true, "To start a new Activity": false, "To obtain a ViewModel": false, "It is deprecated; use LocalContext instead": false },
    feedback: "LocalContext.current provides the context. requireContext() is an alternative that throws if context is null."
  },
  {
    question: "Which Kotlin collection function transforms each element into another type and returns a new list?",
    choices: { "map": true, "filter": false, "forEach": false, "flatMap": false },
    feedback: "map applies a transformation function to each element. flatMap is used when each element maps to a collection and you want a single flattened list."
  },
  {
    question: "In Room, what is the difference between @Insert and @Insert(onConflict = OnConflictStrategy.REPLACE)?",
    choices: { "REPLACE will replace the row if a conflict (e.g., same primary key) occurs; default throws an exception": true, "No difference; REPLACE is the default": false, "REPLACE deletes all rows and inserts new ones": false, "REPLACE is not a valid strategy": false },
    feedback: "By default, @Insert fails on conflict. OnConflictStrategy.REPLACE overwrites the existing row."
  },
  {
    question: "What is the purpose of the Flow's stateIn() operator?",
    choices: { "Converts a cold Flow into a StateFlow, sharing a single subscription and requiring an initial value": true, "Converts a flow to a list": false, "It is the same as collectAsState()": false, "It makes the flow emit only once": false },
    feedback: "stateIn() creates a StateFlow from an upstream flow, specifying the scope, sharing strategy, and initial value."
  },
  {
    question: "Which Compose layout modifier ensures a composable has the same width as its parent?",
    choices: { "Modifier.fillMaxWidth()": true, "Modifier.width(parentSize())": false, "Modifier.matchParentWidth()": false, "Modifier.align(Alignment.Fill)": false },
    feedback: "fillMaxWidth() expands to occupy the full cross‑axis width of the parent."
  },
  {
    question: "What does the '.value' property do on a MutableStateFlow?",
    choices: { "Sets or gets the current held value and notifies collectors": true, "Resets the flow to its initial value": false, "Starts the flow collection": false, "Casts the flow to a State": false },
    feedback: "Setting _state.value = newValue updates the state and triggers emission; reading it returns the current value."
  },
  {
    question: "Why should you avoid using GlobalScope in Android apps?",
    choices: { "Because its coroutines are not tied to any lifecycle and can cause memory leaks and wasted resources": true, "It is removed from Kotlin": false, "It is only available on JVM": false, "It does not support exception handling": false },
    feedback: "GlobalScope coroutines run until they complete or the process dies, regardless of UI state."
  },
  {
    question: "What is the correct syntax to create a list of Strings in Kotlin?",
    choices: { "listOf(\"A\", \"B\")": true, "new List(\"A\",\"B\")": false, "[String]{\"A\",\"B\"}": false, "immutableListOf(\"A\",\"B\")": false },
    feedback: "listOf creates an immutable list. arrayListOf() would create a mutable one."
  },
  {
    question: "How do you display a Toast message in a Compose app?",
    choices: { "Use Toast.makeText(context, msg, duration).show() with a context from LocalContext": true, "Use a Toast composable": false, "Use SnackbarHost": false, "Toasts are disabled in Compose": false },
    feedback: "Toast is still available; use LocalContext.current to get the context. Snackbar is the Material‑preferred way but Toast still works."
  },
  {
    question: "What is the purpose of the 'key' parameter in LazyColumn's items?",
    choices: { "To provide a stable identity for each item, ensuring efficient recomposition and animations": true, "To specify the index of the item": false, "To encrypt the item": false, "To define the sorting order": false },
    feedback: "Without a proper key, Compose may treat items as the same across updates, causing visual glitches."
  },
  {
    question: "In the MVVM pattern, which layer is responsible for caching decisions?",
    choices: { "Repository": true, "ViewModel": false, "Model (data class)": false, "UI": false },
    feedback: "The Repository decides whether to fetch from network, local cache, or memory, and handles the coordination."
  },
  {
    question: "What does the @Composable function Surface do by default?",
    choices: { "It creates a material surface with elevation and applies the background colour from the theme": true, "It renders a button": false, "It sets the window background": false, "It clips its children to a circle": false },
    feedback: "Surface is a container for content; it applies background and content colour and supports elevation and shape."
  },
  {
    question: "What is the correct way to cancel a coroutine launched inside a LaunchedEffect?",
    choices: { "It is automatically cancelled when the key changes or the composable leaves composition": true, "Call .cancel() from a button": false, "Use Channel to signal": false, "It cannot be cancelled": false },
    feedback: "LaunchedEffect’s lifecycle is tied to composition. No manual cancellation is needed."
  },
  {
    question: "Which Kotlin operator checks the referential equality (same object) of two variables?",
    choices: { "===": true, "==": false, "equals()": false, "is": false },
    feedback: "=== checks if two references point to the exact same object. == checks structural equality (calls equals())."
  },
  {
    question: "Why does Room forbid running database operations on the main thread by default?",
    choices: { "To prevent UI freezes; long DB operations would block the main thread": true, "Because Room uses a separate process": false, "It is a security measure": false, "Room doesn't forbid it; developers must do it manually": false },
    feedback: "Room’s suspend functions or Flow allow you to call from main safely; non‑suspend queries would crash if called on the main thread without a custom executor."
  },
  {
    question: "How do you make a composable’s value survive configuration changes without a ViewModel?",
    choices: { "Use rememberSaveable": true, "Use remember": false, "Use a companion object": false, "Save to SharedPreferences manually": false },
    feedback: "rememberSaveable stores the value in the instance state bundle, which survives configuration changes and process death."
  },
  {
    question: "What does the AndroidViewModel class provide that a plain ViewModel does not?",
    choices: { "Access to the Application context via the application property": true, "A built‑in Repository": false, "Automatic database syncing": false, "Support for SavedStateHandle": false },
    feedback: "AndroidViewModel receives the Application object in its constructor, useful for, e.g., getting Room database instance."
  },
  {
    question: "What is the function of the build.gradle.kts file at the module level?",
    choices: { "It declares dependencies, plugins, and Android configuration for that module": true, "It lists all the files in the project": false, "It controls the version of Android Studio": false, "It is used only for testing": false },
    feedback: "module‑level build.gradle.kts applies plugins (kotlin‑android, kapt) and adds implementations for libraries."
  },
  {
    question: "What is a common practice to keep the UI code clean in Compose?",
    choices: { "Extract reusable UI pieces into stateless @Composable functions": true, "Put everything in one function for simplicity": false, "Use XML for complex parts": false, "Use only MaterialTheme components": false },
    feedback: "Stateless composables that take parameters and callbacks are the building blocks of a clean Compose codebase."
  }
];

// Shuffle the questions order
shuffleArray(questions);

let currentQuestionIndex = 0;
let score = 0;

const questionEl = document.getElementById('question');
const choicesEl = document.getElementById('choices');
const nextBtn = document.getElementById('next-btn');
const scoreEl = document.getElementById('score');
const feedbackEl = document.getElementById('feedback');

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function showQuestion() {
  const q = questions[currentQuestionIndex];
  questionEl.textContent = q.question;
  choicesEl.innerHTML = '';
  feedbackEl.textContent = '';
  feedbackEl.style.display = 'none';

  const answerKeys = Object.keys(q.choices);
  const shuffled = shuffleArray([...answerKeys]);

  shuffled.forEach(answerText => {
    const btn = document.createElement('button');
    btn.textContent = answerText;
    btn.addEventListener('click', () => selectAnswer(answerText));
    choicesEl.appendChild(btn);
  });

  nextBtn.style.display = 'none';
  scoreEl.textContent = `Score: ${score}`;
}

function selectAnswer(selectedText) {
  const q = questions[currentQuestionIndex];
  const isCorrect = q.choices[selectedText];

  const buttons = choicesEl.querySelectorAll('button');
  buttons.forEach(btn => (btn.disabled = true));

  buttons.forEach(btn => {
    if (q.choices[btn.textContent]) {
      btn.style.backgroundColor = 'green';
    } else if (btn.textContent === selectedText && !isCorrect) {
      btn.style.backgroundColor = 'red';
    }
  });

  if (isCorrect) {
    score++;
  }

  feedbackEl.textContent = q.feedback;
  feedbackEl.style.display = 'block';

  nextBtn.style.display = 'block';
  scoreEl.textContent = `Score: ${score}`;
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  questionEl.textContent = 'Quiz finished!';
  choicesEl.innerHTML = '';
  nextBtn.style.display = 'none';
  feedbackEl.style.display = 'none';
  scoreEl.textContent = `Your final score: ${score} / ${questions.length}`;
}

nextBtn.addEventListener('click', nextQuestion);

showQuestion();