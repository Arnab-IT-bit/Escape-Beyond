export const hasPermission = (permission) => {
    const user = JSON.parse(localStorage.getItem("adminUser"))
    // super admin can access every thing
    if(user?.role == "Super admin") return true

    if (!permission) return true;

    const permissionString = localStorage.getItem("permissions");

    if (!permissionString) return false;

    try {

        const permissions = JSON.parse(permissionString);

        return permissions.includes(permission);

    } catch (error) {

        console.error("Invalid permissions in localStorage");

        return false;

    }

};