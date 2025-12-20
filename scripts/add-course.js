addEventListener("DOMContentLoaded", function(){
    document.querySelector("#submit").addEventListener("click", addCourse)
})

async function addCourse(){
    const newCourse = {
        courseName : document.querySelector("#courseName").value,
        instrMethod : document.querySelector("#instrMethod").value,
        slots : document.querySelector("#slots").value,
        hourStart : document.querySelector("#startHours").value,
        hourEnd : document.querySelector("#endHours").value,
        daysOfWeek : daysCalc(),
        calStartDate : document.querySelector("#startDate").value,
        calEndDate : document.querySelector("#endDate").value,
        instructor : localStorage.getItem("uname"), // CHECK THIS
        description : document.querySelector("#description").value
    }
    
    console.log(newCourse)
    const response = await fetch('http://localhost:3000/api/courses', {
        method: 'POST',
        headers: {
            "Content-Type" : "application/json"
        },
        body: JSON.stringify(newCourse)
    })

    if (response.ok) {
        alert("Added course.")
    }
    else {
        alert(`There was an error... ${response.err}`)
    }
}

function daysCalc(){
    let days = []
    // there's probably a better way to do this than if statements but crunch time
    if (document.querySelector("#monday").checked == true) {
        days.push("Monday")
    }
    if (document.querySelector("#tuesday").checked == true) {
        days.push("Tuesday")
    }
    if (document.querySelector("#wednesday").checked == true) {
        days.push("Wednesday")
    }
    if (document.querySelector("#thursday").checked == true) {
        days.push("Thursday")
    }
    if (document.querySelector("#friday").checked == true) {
        days.push("Friday")
    }
    if (document.querySelector("#saturday").checked == true) {
        days.push("Saturday")
    }

    console.log(days)
    return days
}