<script setup>
import { useUserStore } from '@/stores/users';
import { ref, computed } from 'vue'

const getuser = useUserStore()
const editID = ref(null)
const currentPage = ref(1)
const itemsPerPage = ref(5)
const addForm = ref({
    firstName: '',
    lastName: '',
    gender: '',
    age: '',
    address: ''

})
const paginatedUsers = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage.value
    const end = start + itemsPerPage.value
    return getuser.users.slice(start, end)
})
const totalPages = computed(() => {
    return Math.ceil(getuser.users.length / itemsPerPage.value)
})

const UpdateU = (user) => {
    console.log("user", user);
    console.log("before editId", editID)
    editID.value = user.id
    console.log("editID", editID)
    // console.log("before editForm", editForm)

    editForm.value = {
        firstName: user.firstName,
        lastName: user.lastName,
        gender: user.gender,
        age: user.age
    }
    console.log("editForm", editForm)
}
const saveDetails = (id) => {
    getuser.updateUser(id, editForm.value)
    editID.value = null
}
const saveAddedData = () => {
    if (!addForm.value.firstName || !addForm.value.lastName || !addForm.value.age || !addForm.value.address) {
        alert("please add all the details")
    } else {

        getuser.addUser(addForm.value)
        addForm.value = {
            firstName: '',
            lastName: '',
            gender: '',
            age: '',
            address: ''
        }
    }
}
</script>
<template>
    <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">
        Add New User
    </button>
    <br>
    <br>

    <button @click="getuser.fetchUser">Fetch User</button>
    <br>
    <br>
    <div>
        <table class="table table-striped">
            <thead>
                <th>Sr.No</th>
                <th>FirstName</th>
                <th>LastName</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Address</th>
                <th>Image</th>
                <th>Actions</th>

            </thead>
            <tbody>
                <tr v-for="user in paginatedUsers"> n
                    <td>{{ user.count }}</td>
                    <td>
                        <span v-if="editID !== user.id">{{ user.firstName }}</span>
                        <input v-else v-model="editForm.firstName">
                    </td>
                    <td>
                        <span v-if="editID !== user.id">{{ user.lastName }}</span>
                        <input v-else v-model="editForm.lastName">
                    </td>
                    <td>
                        <span v-if="editID !== user.id">{{ user.age }}</span>
                        <input v-else v-model="editForm.age">
                    </td>
                    <td>{{ user.gender }}</td>
                    <td>
                        <span v-for="add in user.address">
                            {{ add }}
                        </span>
                    </td>
                    <td><img :src="user.image"></img></td>
                    <td>
                        <div v-if="editID !== user.id">
                            <button @click="UpdateU(user)">Edit</button>
                        </div>
                        <div v-else>
                            <button @click="saveDetails(user.id)">Save</button>
                        </div>

                        <button @click="getuser.deleteUser(user.id)">Delete</button>
                    </td>

                </tr>
            </tbody>
        </table>
        <div class="d-flex gap-2 mt-3">
            <button class="btn btn-secondary" :disabled="currentPage === 1" @click="currentPage--">
                Prev
            </button>

            <span class="align-self-center">
                Page {{ currentPage }} of {{ totalPages }}
            </span>

            <button class="btn btn-secondary" :disabled="currentPage === totalPages" @click="currentPage++">
                Next
            </button>
        </div>

    </div>
    <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title fs-5" id="exampleModalLabel">Modal title</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <span>FirstName :</span><input v-model="addForm.firstName" required />
                    <br><br>
                    <span>LastName :</span><input v-model="addForm.lastName" required />
                    <br><br>
                    <span>Age : </span><input type="number" v-model="addForm.age">
                    <br><br>
                    <span>Gender : </span><select v-model="addForm.gender">
                        <option value="female">FeMale</option>
                        <option value="male">FeMale</option>
                    </select>
                    <br><br>
                    <span>Address : </span><textarea type="number" v-model="addForm.address"> </textarea>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" class="btn btn-primary" @click="saveAddedData()" data-bs-dismiss="modal">Save
                        changes</button>
                </div>
            </div>
        </div>
    </div>
</template>