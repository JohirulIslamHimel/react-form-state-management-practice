/**
 * 1. e.target.[name of the input field].value
 * 2. use form action & formData in the action handler. formData.get("name of the input field")
 * 3. controlled component. use state on change of the field.One per each field. Useful to dynamically handle error
 * 4. handle all controlled field on one state object
 * const [formData, setFormData] = useState({
 * name: "",
 * password:"",
 * phone: "",
 * })
 *4. uncontrolled using useRef
 */
