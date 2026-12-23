<script setup lang="ts">
import { ref, useTemplateRef } from 'vue';

const filterTags = ref(new Set<String>(["test","test2"]));
const addFilterTag = ref(null);
function addFilterTagFn(){
    if(addFilterTag.value)
        filterTags.value.add(addFilterTag.value);
}

// version
const versions = ref([
    "master",
    "0.0",
    "0.1",
    "0.2",
    "0.3",
    "0.4",
    "0.5",
]);

const modifiedClient = ref(false);
const iconInput = ref<HTMLInputElement|null>(null);
const iconPreview = ref<HTMLImageElement|null>(null);

function openIconSelection(){
    if(iconInput.value)
        iconInput.value.click();
}
function uploadIcon(){
    if(iconInput.value && iconInput.value.files){
        if(iconInput.value.files.length > 0){
            var file = iconInput.value.files[0];
            
            if(iconPreview.value && file){
                var url = URL.createObjectURL(file);
                iconPreview.value.onload = ()=>{
                    URL.revokeObjectURL(url);
                }
                iconPreview.value.src = url; 
            }
        }
    }
}
</script>
<template>
    <div class="content">

        <div class="warning">
            <div class="content">
                Backend is offline, please try again later.
            </div>
        </div>
        <div style="background-color: #0007;padding: 1em; border-radius: 0.5em; ">
            <h1>Add Server </h1>
            <div style="display: grid; grid-template-columns: 1fr 1fr;">
                <!-- adress -->
                <label for="adress" class="attributeKey"> Name: </label>
                <input type="text" class="attributeValue" name="adress" id="" placeholder="Server Address" style="font-size: 1em;padding: 0.5em;"> <br>
                <!-- description -->
                <label for="description" class="attributeKey"> Description: </label>
                <textarea name="description" class="attributeValue" id="" cols="30" rows="10" style="text-align: left;" placeholder="description"/>
                <!-- Icon -->
                <label for="icon" class="attributeKey"> Icon: <br> 
                    <small>
                        (256 x 256)
                    </small>

                    <input type="file" ref="iconInput" style="display: none;" @change="uploadIcon">
                </label>
                <div class="attributeValue" style="padding: 0.5em 0em;">

                    <button  style="margin:0; padding: 0.5em;width: 100%; border-radius: 0.5em;font-size: 1em; " v-on:click="openIconSelection">
                        Upload
                        <img src="/ui/file_explorer_icon.png" alt="" style="box-sizing: border-box;height: 1em;" >
                    </button>
                    <div style="display: flex; justify-content: center;">
                        <img ref="iconPreview" style="max-width: 100%;max-height: 100%;">
                    </div>
                </div>
                <!-- version -->
                <label for="version" class="attributeKey"> Version: <br> 
                    <small>
                        Servers usually only support one version <br>
                        but modified servers may support multiple versions <br>
                    </small>
                </label>
                <div class="attributeValue">
                    <div v-for="version in versions">
                        <input  type="checkbox" name="" id="">
                        <label for="version" class="attributeKey"> {{version}} </label>
                    </div>
                </div>
                <!-- addon -->
                <label for="addon" class="attributeKey"> Addon: </label>
                <div class="attributeValue" style="padding: 0;">
                    <input type="checkbox"  name="addon" id="" style="margin: 0.5em;"> uses addons <br> 
                </div>
                <!-- mod -->
                <label for="mod" class="attributeKey"> Mod: </label>
                <div class="attributeValue" style="padding: 0;">
                    <input type="checkbox" name="mod" id="" style="margin: 0.5em;"> server code has been modified <br>
                    <input type="checkbox" v-model="modifiedClient" name="mod" id="" style="margin: 0.5em;"> requires modified client <br>
                    <input v-if="modifiedClient" type="url"  name="mod" id="" placeholder="git repository of mod" style="font-size: 1em;padding: 0.5em;width: 100%;box-sizing: border-box;"> <br>
                </div>
                <!-- Website -->
                <label for="website" class="attributeKey"> Website: </label>
                <input type="url" class="attributeValue" name="website" id="" placeholder="Website" style="font-size: 1em;padding: 0.5em;box-sizing: border-box"> <br>

            </div>
            <div style="padding: 0.5em">
                <label for="tags" > tags: <br> <small>(maximum 7)</small> </label>
                <div style="display: flex;gap: 2px;padding-top: 1em;flex-wrap: wrap;" >
                    <div v-for="tag in filterTags" style="background-color: green; border-radius: 0.5em; width: fit-content; padding: 0.5em;cursor: pointer;"
                    v-on:click="filterTags.delete(tag)">
                    {{tag}} 
                    <img src="/ui/delete_icon.png" alt="" style="height: 1em;cursor: pointer;">
                    </div>
                
                    <div v-if="filterTags.size<7" style="background-color: green; border-radius: 0.5em; width: fit-content; padding: 0.25em;cursor: pointer;">  
                        <input  type="text" name="" id="" v-model="addFilterTag" style="height: 2em; box-sizing: border-box; font-size: 1em;margin: 0;vertical-align:  bottom;" >
                        <div style="display: inline-block;  height: 2em; width: 1.5em; background-color: #00000099; margin: 0 0.1em;vertical-align: bottom; box-sizing: border-box; border-radius: 0.5em; text-align: center;padding: 0.5em;"
                        v-on:click="addFilterTagFn"
                        >
                            +
                        </div>
                    </div>
                </div>
                <div style="width: 100%;display: flex;justify-content: flex-end;">
                    <button style="height: 2em; box-sizing: border-box; font-size: 1.5em;">Submit</button>
                </div>
            </div>
        </div>

    </div>
</template>
<style>
.content {
    padding: 1em;
}
.warning {
    background-color: #770000;
    border-radius: 5px;
}
.attributeKey{
    font-size: 1em;
    padding: 0.5em;
    grid-column: 1;
}
.attributeValue{
    padding: 0.5em;
    grid-column: 2;
}
</style>