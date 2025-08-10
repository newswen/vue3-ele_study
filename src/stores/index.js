import {ref, computed} from 'vue'
import {defineStore} from 'pinia'

//自定义返回内容
function initState() {
    return {
        isAsideCollapse: false,
    }
}

export const allCounterStore = defineStore('allData', () => {
    // //state
    // const count = ref(0);
    // //getter
    // const doubleCount = computed(() => count.value * 2);
    //
    // //actions
    // function increment() {
    //     count.value++
    // }
    const state = ref(initState())

    return {state}
})
