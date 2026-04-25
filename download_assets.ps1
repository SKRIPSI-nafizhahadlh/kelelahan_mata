$assets = @(
    @{
        name = "halaman_beranda_kalibrasi"
        img = "https://lh3.googleusercontent.com/aida/ADBb0uiq2F-kIGxOJaE4x1Yyo1yditkqceUwlyV-5UYiXs8aedBP0gXysg3QyWE_NyEGu95Gyyd4m6ryInOATpqvehyN_FPsnTlPJ35PWhP4k0PKFU5eRVb7nfOkXUD6NnxkoNr41l9RxMQcZFPqlyfRt6_DlyQCpIr4TufkWvfClOfzydkUTs1gWakp457i_zvQ7T4e8ioidkucUohZKCW4bCqHxHXZloqnWWPJL2ap3wxyk9xuV2QWxVWktoI"
        html = "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzY5NDYyZDk3ZjQyNDQ3NTVhOGMzNDI3NDRkNmJkNDIwEgsSBxCVnYSt_RUYAZIBIwoKcHJvamVjdF9pZBIVQhM4MTE1Nzk1MTQ1MzQ4NDM2Mzk0&filename=&opi=89354086"
    },
    @{
        name = "laporan_parameter_teknis"
        img = "https://lh3.googleusercontent.com/aida/ADBb0ujszSrmyhWOQgJoFPATinbzxlVz6WOxM9s-5_V9zV7lyyOTlrE-8skNjBCWrmFcVsMAeLX0IVPVHySHq381YSgMBeNsF_7sHP7UksaASpJZTuxRO81dnzMeJemGmE5waj_T-ErpKWrKJT3iKht8lvKpU9o0MZNayTG0-7wrhVHoS5aSS_2aIz4fAbEqOHBacJUyA2bLJyK9woyIYwYzzGvf81E2ggOkUMmxHdBeyXeuyAoE-0Zw7jTPvsc"
        html = "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzQxMGYzYTRiMjczMjQ2M2RiNmUxNjVhYjA4ZTQ4YjI5EgsSBxCVnYSt_RUYAZIBIwoKcHJvamVjdF9pZBIVQhM4MTE1Nzk1MTQ1MzQ4NDM2Mzk0&filename=&opi=89354086"
    },
    @{
        name = "dashboard_deteksi_realtime"
        img = "https://lh3.googleusercontent.com/aida/ADBb0ug2yekXs_kP7P0KNK4RXhfZUEBTc8nM_IqKhfMIWDvbt8Y5hd_82eSJWo0aTwphYxQjX1hUQQaC3bksZV0Z5KT_Lktv8JVAjWeR6exGMZ8yqG82Mkl1tLvgB6hgvr-KHDDKC4hldp6ZcxQOOXo0VaDcdtgviiJyh3nu24y_Ey4rlmZ20e5AFT6jG7J2bJ9snnjCXbUHCL9AC_pNUaCQEKTa_YIVmZRx9lkS8K7FWASKVPJCV1xcHxBNoyg"
        html = "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2Y0MjJjNTFiOGY3NzRlN2VhZWFmNzE0ZGFmYzRhZmFiEgsSBxCVnYSt_RUYAZIBIwoKcHJvamVjdF9pZBIVQhM4MTE1Nzk1MTQ1MzQ4NDM2Mzk0&filename=&opi=89354086"
    }
)

foreach ($asset in $assets) {
    Write-Host "Downloading $($asset.name)..."
    curl.exe -L $asset.img -o "stitch_assets/$($asset.name).png"
    curl.exe -L $asset.html -o "stitch_assets/$($asset.name).html"
}
